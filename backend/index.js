const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Helper function for database operations (MySQL compatible)
const dbRun = async (query, params) => {
    const [result] = await db.query(query, params);
    return { lastID: result.insertId, changes: result.affectedRows };
};

const dbAll = async (query, params) => {
    const [rows] = await db.query(query, params);
    return rows;
};

const dbGet = async (query, params) => {
    const [rows] = await db.query(query, params);
    return rows[0];
};

// Generic CRUD factory
const createCRUD = (tableName, idName) => {
    // Get all
    app.get(`/api/${tableName.toLowerCase()}`, async (req, res) => {
        try {
            const rows = await dbAll(`SELECT * FROM ${tableName}`);
            res.json(rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // Get by ID
    app.get(`/api/${tableName.toLowerCase()}/:id`, async (req, res) => {
        try {
            const row = await dbGet(`SELECT * FROM ${tableName} WHERE ${idName} = ?`, [req.params.id]);
            if (!row) return res.status(404).json({ error: 'Not found' });
            res.json(row);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // Create
    app.post(`/api/${tableName.toLowerCase()}`, async (req, res) => {
        try {
            const keys = Object.keys(req.body);
            const values = Object.values(req.body);
            const placeholders = keys.map(() => '?').join(',');
            const result = await dbRun(`INSERT INTO ${tableName} (${keys.join(',')}) VALUES (${placeholders})`, values);
            res.status(201).json({ [idName]: result.lastID });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // Update
    app.put(`/api/${tableName.toLowerCase()}/:id`, async (req, res) => {
        try {
            const keys = Object.keys(req.body);
            const values = Object.values(req.body);
            const setClause = keys.map(key => `${key} = ?`).join(',');
            await dbRun(`UPDATE ${tableName} SET ${setClause} WHERE ${idName} = ?`, [...values, req.params.id]);
            res.json({ message: 'Updated successfully' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });

    // Delete
    app.delete(`/api/${tableName.toLowerCase()}/:id`, async (req, res) => {
        try {
            await dbRun(`DELETE FROM ${tableName} WHERE ${idName} = ?`, [req.params.id]);
            res.json({ message: 'Deleted successfully' });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    });
};

// Statistics endpoint for Dashboard
app.get('/api/stats', async (req, res) => {
    try {
        const totalFarmers = await dbGet('SELECT COUNT(*) as count FROM FARMER');
        const totalPaddy = await dbGet('SELECT SUM(quantity) as sum FROM PADDY');
        const totalMilled = await dbGet('SELECT SUM(input_quantity) as sum FROM MILLING');
        const totalRice = await dbGet('SELECT SUM(current_stock) as sum FROM INVENTORY');
        const totalSales = await dbGet('SELECT SUM(total_amount) as sum FROM SALES');
        const activeMilling = await dbGet('SELECT COUNT(*) as count FROM MILLING');
        const totalCustomers = await dbGet('SELECT COUNT(*) as count FROM CUSTOMER');
        
        const paddyInStock = (parseFloat(totalPaddy.sum) || 0) - (parseFloat(totalMilled.sum) || 0);

        res.json({
            totalFarmers: totalFarmers.count,
            paddyInStock: paddyInStock,
            processedRice: parseFloat(totalRice.sum) || 0,
            monthlySales: parseFloat(totalSales.sum) || 0,
            activeMilling: activeMilling.count,
            registeredCustomers: totalCustomers.count
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Register CRUD routes for all tables
createCRUD('RICEMILL', 'mill_id');
createCRUD('FARMER', 'farmer_id');
createCRUD('PADDY', 'paddy_id');
createCRUD('MILLING', 'milling_id');
createCRUD('RICE', 'rice_id');
createCRUD('CUSTOMER', 'customer_id');
createCRUD('SALES', 'sale_id');
createCRUD('SALESDETAILS', 'detail_id');
createCRUD('INVENTORY', 'inventory_id');

// Custom logic for inventory update when rice is produced or sold
app.post('/api/milling_with_inventory', async (req, res) => {
    const { paddy_id, date_milled, input_quantity, output_quantity, rice_type, price_per_kg } = req.body;
    
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();
        
        // 1. Create Milling record
        const [millingResult] = await connection.execute(`INSERT INTO MILLING (paddy_id, date_milled, input_quantity, output_quantity) VALUES (?, ?, ?, ?)`, 
            [paddy_id, date_milled, input_quantity, output_quantity]);
        const milling_id = millingResult.insertId;

        // 2. Create Rice record
        const [riceResult] = await connection.execute(`INSERT INTO RICE (milling_id, type, quantity, price_per_kg) VALUES (?, ?, ?, ?)`,
            [milling_id, rice_type, output_quantity, price_per_kg]);
        const rice_id = riceResult.insertId;

        // 3. Update Inventory
        await connection.execute(`INSERT INTO INVENTORY (rice_id, stock_in, current_stock) VALUES (?, ?, ?)`,
            [rice_id, output_quantity, output_quantity]);

        await connection.commit();
        res.status(201).json({ message: 'Milling and Inventory updated', milling_id, rice_id });
    } catch (err) {
        await connection.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        connection.release();
    }
});

// Custom logic for sales with inventory update
app.post('/api/sales_with_inventory', async (req, res) => {
    const { customer_id, date, items } = req.body; // items: [{rice_id, quantity, subtotal}]
    
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();
        const total_amount = items.reduce((sum, item) => sum + item.subtotal, 0);
        
        // 1. Create Sales record
        const [salesResult] = await connection.execute(`INSERT INTO SALES (customer_id, date, total_amount) VALUES (?, ?, ?)`, 
            [customer_id, date, total_amount]);
        const sale_id = salesResult.insertId;

        for (const item of items) {
            // 2. Create SalesDetails record
            await connection.execute(`INSERT INTO SALESDETAILS (sale_id, rice_id, quantity, subtotal) VALUES (?, ?, ?, ?)`,
                [sale_id, item.rice_id, item.quantity, item.subtotal]);

            // 3. Update Inventory
            await connection.execute(`UPDATE INVENTORY SET stock_out = stock_out + ?, current_stock = current_stock - ? WHERE rice_id = ?`,
                [item.quantity, item.quantity, item.rice_id]);
        }

        await connection.commit();
        res.status(201).json({ message: 'Sale recorded and Inventory updated', sale_id });
    } catch (err) {
        await connection.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        connection.release();
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
