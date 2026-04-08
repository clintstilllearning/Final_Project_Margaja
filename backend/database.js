require('dotenv').config();
const mysql = require('mysql2');

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'admin',
    password: process.env.DB_PASSWORD || 'admin1234',
    database: process.env.DB_NAME || 'ricemill_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const db = pool.promise();

async function initializeDatabase() {
    try {
        // Test connection first
        await db.query("SELECT 1");
        console.log(`CONNECTED TO MYSQL DATABASE: ${process.env.DB_NAME || 'ricemill_db'}`);

        // Create tables if they don't exist
        await db.execute(`CREATE TABLE IF NOT EXISTS RICEMILL (
            mill_id INT PRIMARY KEY AUTO_INCREMENT,
            name VARCHAR(255) NOT NULL,
            location VARCHAR(255),
            contact_no VARCHAR(255)
        )`);

        await db.execute(`CREATE TABLE IF NOT EXISTS FARMER (
            farmer_id INT PRIMARY KEY AUTO_INCREMENT,
            name VARCHAR(255) NOT NULL,
            contact_no VARCHAR(255),
            address TEXT
        )`);

        await db.execute(`CREATE TABLE IF NOT EXISTS PADDY (
            paddy_id INT PRIMARY KEY AUTO_INCREMENT,
            farmer_id INT,
            mill_id INT,
            date_received DATE,
            quantity DECIMAL(10,2),
            FOREIGN KEY (farmer_id) REFERENCES FARMER(farmer_id),
            FOREIGN KEY (mill_id) REFERENCES RICEMILL(mill_id)
        )`);

        await db.execute(`CREATE TABLE IF NOT EXISTS MILLING (
            milling_id INT PRIMARY KEY AUTO_INCREMENT,
            paddy_id INT,
            date_milled DATE,
            input_quantity DECIMAL(10,2),
            output_quantity DECIMAL(10,2),
            FOREIGN KEY (paddy_id) REFERENCES PADDY(paddy_id)
        )`);

        await db.execute(`CREATE TABLE IF NOT EXISTS RICE (
            rice_id INT PRIMARY KEY AUTO_INCREMENT,
            milling_id INT,
            type VARCHAR(255),
            quantity DECIMAL(10,2),
            price_per_kg DECIMAL(10,2),
            FOREIGN KEY (milling_id) REFERENCES MILLING(milling_id)
        )`);

        await db.execute(`CREATE TABLE IF NOT EXISTS CUSTOMER (
            customer_id INT PRIMARY KEY AUTO_INCREMENT,
            name VARCHAR(255) NOT NULL,
            contact_no VARCHAR(255)
        )`);

        await db.execute(`CREATE TABLE IF NOT EXISTS SALES (
            sale_id INT PRIMARY KEY AUTO_INCREMENT,
            customer_id INT,
            date DATE,
            total_amount DECIMAL(10,2),
            FOREIGN KEY (customer_id) REFERENCES CUSTOMER(customer_id)
        )`);

        await db.execute(`CREATE TABLE IF NOT EXISTS SALESDETAILS (
            detail_id INT PRIMARY KEY AUTO_INCREMENT,
            sale_id INT,
            rice_id INT,
            quantity DECIMAL(10,2),
            subtotal DECIMAL(10,2),
            FOREIGN KEY (sale_id) REFERENCES SALES(sale_id),
            FOREIGN KEY (rice_id) REFERENCES RICE(rice_id)
        )`);

        await db.execute(`CREATE TABLE IF NOT EXISTS INVENTORY (
            inventory_id INT PRIMARY KEY AUTO_INCREMENT,
            rice_id INT,
            stock_in DECIMAL(10,2) DEFAULT 0,
            stock_out DECIMAL(10,2) DEFAULT 0,
            current_stock DECIMAL(10,2) DEFAULT 0,
            FOREIGN KEY (rice_id) REFERENCES RICE(rice_id)
        )`);

        // Insert default mill if none exists
        const [mills] = await db.query("SELECT COUNT(*) as count FROM RICEMILL");
        if (mills[0].count === 0) {
            await db.execute(`INSERT INTO RICEMILL (name, location, contact_no) VALUES (?, ?, ?)`, 
                ['Default Rice Mill', 'Main Branch', '555-0123']);
            console.log("Default mill record created.");
        }

        console.log("MySQL Tables initialized successfully.");
    } catch (err) {
        console.error("CRITICAL ERROR: Could not connect to MySQL!", err.message);
        console.error("Please ensure MySQL is running and the database 'ricemill_db' exists.");
    }
}

initializeDatabase();

module.exports = db;
