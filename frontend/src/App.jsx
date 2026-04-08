import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './App.css';

const API_BASE = 'http://localhost:5000/api';

// Icons as simple SVG components
const Icons = {
  Dashboard: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>,
  Farmers: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
  Paddy: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>,
  Milling: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>,
  Rice: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20.94c1.88-1.55 3-3.5 3-5.44 0-1.15-.48-2.25-1.1-3.13a8.11 8.11 0 0 0-4.8-2.31c-.34-.05-.68-.1-1.1-.1s-.76.05-1.1.1a8.11 8.11 0 0 0-4.8 2.31C3.48 13.25 3 14.35 3 15.5c0 1.94 1.12 3.89 3 5.44C7.88 22.49 10 23 10 23s2.12-.51 4-2.06z"></path></svg>,
  Customer: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>,
  Sales: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>,
  Inventory: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"></path><path d="M21 12v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6"></path><path d="M10 12h4"></path></svg>,
};

// Generic Data Table Component
const DataTable = ({ title, columns, data, onEdit, onDelete, onAdd, addLabel }) => (
  <div className="module-view">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
      <h1>{title}</h1>
      {onAdd && <button className="btn-accent" onClick={onAdd}>{addLabel || `Add ${title}`}</button>}
    </div>
    <div className="table-container">
      <table>
        <thead>
          <tr>
            {columns.map(col => <th key={col.key}>{col.label}</th>)}
            {(onEdit || onDelete) && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? data.map((item, idx) => (
            <tr key={idx}>
              {columns.map(col => <td key={col.key}>{item[col.key]}</td>)}
              {(onEdit || onDelete) && (
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {onEdit && <button className="btn-secondary" onClick={() => onEdit(item)}>Edit</button>}
                    {onDelete && <button className="btn-danger" onClick={() => onDelete(item)}>Delete</button>}
                  </div>
                </td>
              )}
            </tr>
          )) : <tr><td colSpan={columns.length + 1} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-light)' }}>No data available</td></tr>}
        </tbody>
      </table>
    </div>
  </div>
);

// Modules
const Dashboard = () => {
  const [stats, setStats] = useState({
    totalFarmers: 0,
    paddyInStock: 0,
    processedRice: 0,
    monthlySales: 0,
    activeMilling: 0,
    registeredCustomers: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${API_BASE}/stats`);
        setStats(res.data);
      } catch (err) { console.error(err); }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h1>Operational Overview</h1>
      <div className="card-grid">
        <div className="card"><h3>Total Farmers</h3><div className="value">{stats.totalFarmers}</div></div>
        <div className="card"><h3>Paddy in Stock</h3><div className="value">{stats.paddyInStock.toLocaleString()} kg</div></div>
        <div className="card"><h3>Processed Rice</h3><div className="value">{stats.processedRice.toLocaleString()} kg</div></div>
        <div className="card"><h3>Total Sales</h3><div className="value">₱{stats.monthlySales.toLocaleString()}</div></div>
      </div>
      <div className="card-grid">
        <div className="card"><h3>Total Milling Batches</h3><div className="value">{stats.activeMilling}</div></div>
        <div className="card"><h3>Registered Customers</h3><div className="value">{stats.registeredCustomers}</div></div>
      </div>
    </div>
  );
};

const Farmers = () => {
  const [farmers, setFarmers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({ name: '', contact_no: '', address: '' });

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API_BASE}/farmer`);
      setFarmers(res.data);
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (item) => {
    if (window.confirm(`Are you sure you want to delete farmer ${item.name}?`)) {
      try {
        await axios.delete(`${API_BASE}/farmer/${item.farmer_id}`);
        fetchItems();
      } catch (err) { console.error(err); }
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editItem) await axios.put(`${API_BASE}/farmer/${editItem.farmer_id}`, formData);
      else await axios.post(`${API_BASE}/farmer`, formData);
      setShowForm(false); setEditItem(null); setFormData({ name: '', contact_no: '', address: '' });
      fetchItems();
    } catch (err) { console.error(err); }
  };

  return (
    <>
      {showForm ? (
        <div className="form-container">
          <h2>{editItem ? 'Edit Farmer' : 'Add New Farmer'}</h2>
          <form onSubmit={handleSave}>
            <div className="form-group"><label>Name</label><input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} /></div>
            <div className="form-group"><label>Contact No</label><input value={formData.contact_no} onChange={e => setFormData({...formData, contact_no: e.target.value})} /></div>
            <div className="form-group"><label>Address</label><input value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} /></div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn-primary">Save Farmer</button>
              <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <DataTable 
          title="Farmers Management" 
          columns={[{key: 'farmer_id', label: 'ID'}, {key: 'name', label: 'Name'}, {key: 'contact_no', label: 'Contact'}, {key: 'address', label: 'Address'}]}
          data={farmers}
          onAdd={() => { setShowForm(true); setEditItem(null); }}
          onEdit={(item) => { setEditItem(item); setFormData(item); setShowForm(true); }}
          onDelete={handleDelete}
        />
      )}
    </>
  );
};

const Paddy = () => {
  const [paddy, setPaddy] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ farmer_id: '', mill_id: 1, date_received: '', quantity: '' });

  useEffect(() => { 
    fetchItems();
    fetchFarmers();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API_BASE}/paddy`);
      setPaddy(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchFarmers = async () => {
    try {
      const res = await axios.get(`${API_BASE}/farmer`);
      setFarmers(res.data);
    } catch (err) { console.error(err); }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        farmer_id: parseInt(formData.farmer_id),
        mill_id: parseInt(formData.mill_id),
        quantity: parseFloat(formData.quantity)
      };
      await axios.post(`${API_BASE}/paddy`, payload);
      alert("Paddy receipt saved successfully!");
      setShowForm(false); setFormData({ farmer_id: '', mill_id: 1, date_received: '', quantity: '' });
      fetchItems();
    } catch (err) { 
      console.error(err);
      alert("Error saving paddy receipt: " + (err.response?.data?.error || err.message));
    }
  };

  const handleDelete = async (item) => {
    if (window.confirm(`Are you sure you want to delete paddy receipt #${item.paddy_id}?`)) {
      try {
        await axios.delete(`${API_BASE}/paddy/${item.paddy_id}`);
        fetchItems();
      } catch (err) { console.error(err); }
    }
  };

  return (
    <>
      {showForm ? (
        <div className="form-container">
          <h2>Record New Paddy Receipt</h2>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label>Farmer</label>
              <select required value={formData.farmer_id} onChange={e => setFormData({...formData, farmer_id: e.target.value})}>
                <option value="">Select Farmer</option>
                {farmers.map(f => <option key={f.farmer_id} value={f.farmer_id}>{f.name}</option>)}
              </select>
            </div>
            <div className="form-group"><label>Date Received</label><input type="date" required value={formData.date_received} onChange={e => setFormData({...formData, date_received: e.target.value})} /></div>
            <div className="form-group"><label>Quantity (kg)</label><input type="number" required value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} /></div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn-primary">Save Receipt</button>
              <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <DataTable 
          title="Paddy Receipts" 
          columns={[{key: 'paddy_id', label: 'ID'}, {key: 'date_received', label: 'Date'}, {key: 'quantity', label: 'Quantity (kg)'}, {key: 'farmer_id', label: 'Farmer ID'}]}
          data={paddy}
          addLabel="Record Receipt"
          onAdd={() => setShowForm(true)}
          onDelete={handleDelete}
        />
      )}
    </>
  );
};

const Milling = () => {
  const [milling, setMilling] = useState([]);
  const [paddy, setPaddy] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ paddy_id: '', date_milled: '', input_quantity: '', output_quantity: '', rice_type: '', price_per_kg: '' });

  useEffect(() => { 
    fetchItems();
    fetchPaddy();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API_BASE}/milling`);
      setMilling(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchPaddy = async () => {
    try {
      const res = await axios.get(`${API_BASE}/paddy`);
      setPaddy(res.data);
    } catch (err) { console.error(err); }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/milling_with_inventory`, formData);
      alert("Milling batch recorded successfully!");
      setShowForm(false); setFormData({ paddy_id: '', date_milled: '', input_quantity: '', output_quantity: '', rice_type: '', price_per_kg: '' });
      fetchItems();
    } catch (err) { 
      console.error(err);
      alert("Error recording milling batch: " + (err.response?.data?.error || err.message));
    }
  };

  const handleDelete = async (item) => {
    if (window.confirm(`Are you sure you want to delete milling batch #${item.milling_id}?`)) {
      try {
        await axios.delete(`${API_BASE}/milling/${item.milling_id}`);
        fetchItems();
      } catch (err) { console.error(err); }
    }
  };

  return (
    <>
      {showForm ? (
        <div className="form-container">
          <h2>New Milling Batch</h2>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label>Paddy Receipt #</label>
              <select required value={formData.paddy_id} onChange={e => setFormData({...formData, paddy_id: e.target.value})}>
                <option value="">Select Paddy Receipt</option>
                {paddy.map(p => <option key={p.paddy_id} value={p.paddy_id}>ID: {p.paddy_id} - {p.quantity}kg (Farmer {p.farmer_id})</option>)}
              </select>
            </div>
            <div className="form-group"><label>Date Milled</label><input type="date" required value={formData.date_milled} onChange={e => setFormData({...formData, date_milled: e.target.value})} /></div>
            <div className="form-group"><label>Input Quantity (kg)</label><input type="number" required value={formData.input_quantity} onChange={e => setFormData({...formData, input_quantity: e.target.value})} /></div>
            <div className="form-group"><label>Output Quantity (kg)</label><input type="number" required value={formData.output_quantity} onChange={e => setFormData({...formData, output_quantity: e.target.value})} /></div>
            <div className="form-group"><label>Produced Rice Type</label><input required value={formData.rice_type} onChange={e => setFormData({...formData, rice_type: e.target.value})} /></div>
            <div className="form-group"><label>Initial Price/kg</label><input type="number" step="0.01" required value={formData.price_per_kg} onChange={e => setFormData({...formData, price_per_kg: e.target.value})} /></div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn-primary">Record Batch</button>
              <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <DataTable 
          title="Milling Process" 
          columns={[{key: 'milling_id', label: 'ID'}, {key: 'date_milled', label: 'Date'}, {key: 'input_quantity', label: 'Input (kg)'}, {key: 'output_quantity', label: 'Output (kg)'}]}
          data={milling}
          addLabel="New Milling Batch"
          onAdd={() => setShowForm(true)}
          onDelete={handleDelete}
        />
      )}
    </>
  );
};

const Rice = () => {
  const [rice, setRice] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({ type: '', price_per_kg: 0 });

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API_BASE}/rice`);
      setRice(res.data);
    } catch (err) { console.error(err); }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_BASE}/rice/${editItem.rice_id}`, formData);
      setShowForm(false); setEditItem(null);
      fetchItems();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (item) => {
    if (window.confirm(`Are you sure you want to delete this rice variety?`)) {
      try {
        await axios.delete(`${API_BASE}/rice/${item.rice_id}`);
        fetchItems();
      } catch (err) { console.error(err); }
    }
  };

  return (
    <>
      {showForm ? (
        <div className="form-container">
          <h2>Edit Rice Variety</h2>
          <form onSubmit={handleSave}>
            <div className="form-group"><label>Variety Name</label><input required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} /></div>
            <div className="form-group"><label>Price per kg (₱)</label><input type="number" step="0.01" required value={formData.price_per_kg} onChange={e => setFormData({...formData, price_per_kg: e.target.value})} /></div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn-primary">Update Rice</button>
              <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <DataTable 
          title="Rice Products" 
          columns={[{key: 'rice_id', label: 'ID'}, {key: 'type', label: 'Variety'}, {key: 'price_per_kg', label: 'Price/kg'}, {key: 'quantity', label: 'In Stock'}]}
          data={rice}
          onEdit={(item) => { setEditItem(item); setFormData({ type: item.type, price_per_kg: item.price_per_kg }); setShowForm(true); }}
          onDelete={handleDelete}
        />
      )}
    </>
  );
};

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({ name: '', contact_no: '' });

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API_BASE}/customer`);
      setCustomers(res.data);
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (item) => {
    if (window.confirm(`Are you sure you want to delete customer ${item.name}?`)) {
      try {
        await axios.delete(`${API_BASE}/customer/${item.customer_id}`);
        fetchItems();
      } catch (err) { console.error(err); }
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editItem) await axios.put(`${API_BASE}/customer/${editItem.customer_id}`, formData);
      else await axios.post(`${API_BASE}/customer`, formData);
      setShowForm(false); setEditItem(null); setFormData({ name: '', contact_no: '' });
      fetchItems();
    } catch (err) { console.error(err); }
  };

  return (
    <>
      {showForm ? (
        <div className="form-container">
          <h2>{editItem ? 'Edit Customer' : 'Add New Customer'}</h2>
          <form onSubmit={handleSave}>
            <div className="form-group"><label>Name</label><input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} /></div>
            <div className="form-group"><label>Contact No</label><input value={formData.contact_no} onChange={e => setFormData({...formData, contact_no: e.target.value})} /></div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn-primary">Save Customer</button>
              <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <DataTable 
          title="Customer Registry" 
          columns={[{key: 'customer_id', label: 'ID'}, {key: 'name', label: 'Name'}, {key: 'contact_no', label: 'Contact'}]}
          data={customers}
          onAdd={() => { setShowForm(true); setEditItem(null); }}
          onEdit={(item) => { setEditItem(item); setFormData(item); setShowForm(true); }}
          onDelete={handleDelete}
        />
      )}
    </>
  );
};

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [riceItems, setRiceItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ customer_id: '', date: '', items: [] });
  const [currentItem, setCurrentItem] = useState({ rice_id: '', quantity: 0 });
  const navigate = useNavigate();

  const fetchSales = async () => {
    try {
      const res = await axios.get(`${API_BASE}/sales`);
      setSales(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchCustomers = async () => {
    try {
      const res = await axios.get(`${API_BASE}/customer`);
      setCustomers(res.data);
    } catch (err) { console.error(err); }
  };

  const fetchRice = async () => {
    try {
      const res = await axios.get(`${API_BASE}/rice`);
      setRiceItems(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    fetchSales();
    fetchCustomers();
    fetchRice();
  }, []);

  const handleAddItem = () => {
    if (!currentItem.rice_id || currentItem.quantity <= 0) {
      alert("Please select a rice variety and enter a quantity greater than 0.");
      return;
    }
    const rice = riceItems.find(r => r.rice_id === parseInt(currentItem.rice_id));
    if (!rice) {
      alert("Selected rice variety not found.");
      return;
    }
    const newItem = {
      rice_id: parseInt(currentItem.rice_id),
      quantity: parseFloat(currentItem.quantity),
      rice_name: rice.type,
      subtotal: rice.price_per_kg * parseFloat(currentItem.quantity)
    };
    setFormData({ ...formData, items: [...formData.items, newItem] });
    setCurrentItem({ rice_id: '', quantity: 0 });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (formData.items.length === 0) {
      alert("Please add at least one item to the sale.");
      return;
    }
    try {
      const payload = {
        ...formData,
        customer_id: parseInt(formData.customer_id)
      };
      await axios.post(`${API_BASE}/sales_with_inventory`, payload);
      alert("Sale completed successfully!");
      setShowForm(false);
      setFormData({ customer_id: '', date: '', items: [] });
      fetchSales();
    } catch (err) { 
      console.error(err);
      alert("Error completing sale: " + (err.response?.data?.error || err.message));
    }
  };

  const handleDelete = async (item) => {
    if (window.confirm(`Are you sure you want to delete sale #${item.sale_id}?`)) {
      try {
        await axios.delete(`${API_BASE}/sales/${item.sale_id}`);
        fetchSales();
      } catch (err) { console.error(err); }
    }
  };

  return (
    <>
      {showForm ? (
        <div className="form-container">
          <h2>Record New Sale</h2>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label>Customer</label>
              <select required value={formData.customer_id} onChange={e => setFormData({...formData, customer_id: e.target.value})}>
                <option value="">Select Customer</option>
                {customers.map(c => <option key={c.customer_id} value={c.customer_id}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Date</label>
              <input type="date" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
            
            <div style={{ background: '#f9f9f9', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
              <h3>Add Items</h3>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                <div className="form-group" style={{ flex: 2, marginBottom: 0 }}>
                  <label>Rice Variety</label>
                  <select value={currentItem.rice_id} onChange={e => setCurrentItem({...currentItem, rice_id: e.target.value})}>
                    <option value="">Select Rice</option>
                    {riceItems.map(r => <option key={r.rice_id} value={r.rice_id}>{r.type} (₱{r.price_per_kg}/kg) - Stock: {r.quantity}kg</option>)}
                  </select>
                </div>
                <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                  <label>Quantity (kg)</label>
                  <input type="number" value={currentItem.quantity} onChange={e => setCurrentItem({...currentItem, quantity: parseFloat(e.target.value)})} />
                </div>
                <button type="button" className="btn-secondary" onClick={handleAddItem}>Add Item</button>
              </div>
              
              <table style={{ marginTop: '1rem', width: '100%' }}>
                <thead>
                  <tr><th>Item</th><th>Qty</th><th>Subtotal</th></tr>
                </thead>
                <tbody>
                  {formData.items.map((item, idx) => (
                    <tr key={idx}><td>{item.rice_name}</td><td>{item.quantity}</td><td>₱{item.subtotal.toLocaleString()}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn-primary">Complete Sale</button>
              <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <DataTable 
          title="Sales Transactions" 
          columns={[{key: 'sale_id', label: 'Order #'}, {key: 'date', label: 'Date'}, {key: 'customer_id', label: 'Customer ID'}, {key: 'total_amount', label: 'Total Amount'}]}
          data={sales}
          addLabel="Create New Sale"
          onAdd={() => { setShowForm(true); fetchCustomers(); fetchRice(); }}
          onEdit={(item) => navigate(`/sales/${item.sale_id}`)}
          onDelete={handleDelete}
        />
      )}
    </>
  );
};

const SalesDetails = () => {
  const { id } = useParams();
  const [sale, setSale] = useState(null);
  const [details, setDetails] = useState([]);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const saleRes = await axios.get(`${API_BASE}/sales/${id}`);
        setSale(saleRes.data);
        const detailsRes = await axios.get(`${API_BASE}/salesdetails`);
        setDetails(detailsRes.data.filter(d => d.sale_id === parseInt(id)));
      } catch (err) { console.error(err); }
    };
    fetchDetails();
  }, [id]);

  if (!sale) return <div>Loading...</div>;

  return (
    <div className="module-view">
      <h1>Sales Details</h1>
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3>Order Summary</h3>
        <p><strong>Order #:</strong> {sale.sale_id}</p>
        <p><strong>Customer ID:</strong> {sale.customer_id}</p>
        <p><strong>Date:</strong> {sale.date}</p>
        <p><strong>Total:</strong> ₱{sale.total_amount.toLocaleString()}</p>
      </div>
      <DataTable 
        title="Itemized Details" 
        columns={[{key: 'detail_id', label: 'Item ID'}, {key: 'rice_id', label: 'Rice ID'}, {key: 'quantity', label: 'Quantity (kg)'}, {key: 'subtotal', label: 'Subtotal'}]}
        data={details}
      />
      <NavLink to="/sales" className="btn-secondary" style={{ display: 'inline-block', marginTop: '1rem', textDecoration: 'none' }}>Back to Sales</NavLink>
    </div>
  );
};

const Inventory = () => {
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const res = await axios.get(`${API_BASE}/inventory`);
        setInventory(res.data);
      } catch (err) { console.error(err); }
    };
    fetchInventory();
  }, []);

  return (
    <DataTable 
      title="Inventory Tracking" 
      columns={[{key: 'inventory_id', label: 'Ref'}, {key: 'rice_id', label: 'Rice ID'}, {key: 'stock_in', label: 'Total In'}, {key: 'stock_out', label: 'Total Out'}, {key: 'current_stock', label: 'Current'}]}
      data={inventory}
    />
  );
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <aside className="sidebar">
          <h2><Icons.Rice /> <span>RiceMill Pro</span></h2>
          <nav>
            <ul>
              <li><NavLink to="/" end><Icons.Dashboard /> <span>Dashboard</span></NavLink></li>
              <li><NavLink to="/farmers"><Icons.Farmers /> <span>Farmers</span></NavLink></li>
              <li><NavLink to="/paddy"><Icons.Paddy /> <span>Paddy Receipts</span></NavLink></li>
              <li><NavLink to="/milling"><Icons.Milling /> <span>Milling</span></NavLink></li>
              <li><NavLink to="/rice"><Icons.Rice /> <span>Rice Types</span></NavLink></li>
              <li><NavLink to="/customers"><Icons.Customer /> <span>Customers</span></NavLink></li>
              <li><NavLink to="/sales"><Icons.Sales /> <span>Sales Records</span></NavLink></li>
              <li><NavLink to="/inventory"><Icons.Inventory /> <span>Inventory</span></NavLink></li>
            </ul>
          </nav>
        </aside>
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/farmers" element={<Farmers />} />
            <Route path="/paddy" element={<Paddy />} />
            <Route path="/milling" element={<Milling />} />
            <Route path="/rice" element={<Rice />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/sales/:id" element={<SalesDetails />} />
            <Route path="/inventory" element={<Inventory />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
