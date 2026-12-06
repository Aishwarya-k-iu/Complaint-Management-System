const fs = require('fs');
const path = require('path');

const files = {
  "backend/package.json": [
    '{',
    '  "name": "backend", "version": "1.0.0", "main": "server.js",',
    '  "scripts": { "start": "node server.js", "dev": "nodemon server.js" },',
    '  "dependencies": { "cors": "^2.8.5", "dotenv": "^16.3.1", "express": "^4.18.2", "mongoose": "^8.0.0" },',
    '  "devDependencies": { "nodemon": "^3.0.1" }',
    '}'
  ].join('\n'),

  "backend/server.js": [
    "const express = require('express'); const mongoose = require('mongoose'); const cors = require('cors');",
    "const app = express(); app.use(cors()); app.use(express.json());",
    "mongoose.connect('mongodb://127.0.0.1:27017/complaint_system').then(() => console.log('MongoDB Connected'));",
    "const Complaint = require('./models/Complaint');",
    "app.get('/api/complaints', async (req, res) => res.json(await Complaint.find().sort({ date: -1 })));",
    "app.post('/api/complaints', async (req, res) => res.status(201).json(await new Complaint(req.body).save()));",
    "app.put('/api/complaints/:id/status', async (req, res) => res.json(await Complaint.findByIdAndUpdate(req.params.id, { status: req.body.status })));",
    "app.delete('/api/complaints/:id', async (req, res) => { await Complaint.findByIdAndDelete(req.params.id); res.json({msg: 'Deleted'}); });",
    "app.listen(5000, () => console.log('Backend on port 5000'));"
  ].join('\n'),

  "backend/models/Complaint.js": [
    "const mongoose = require('mongoose');",
    "const ComplaintSchema = new mongoose.Schema({",
    "    name: { type: String, required: true }, title: { type: String, required: true },",
    "    description: { type: String }, category: { type: String, default: 'Infrastructure' },",
    "    priority: { type: String, default: 'Low' }, location: { type: String },",
    "    status: { type: String, default: 'Pending' }, date: { type: Date, default: Date.now }",
    "});",
    "module.exports = mongoose.model('Complaint', ComplaintSchema);"
  ].join('\n'),

  "frontend/package.json": [
    '{',
    '  "name": "frontend", "private": true, "version": "0.0.0", "type": "module",',
    '  "scripts": { "dev": "vite" },',
    '  "dependencies": { "axios": "^1.6.2", "react": "^18.2.0", "react-dom": "^18.2.0" },',
    '  "devDependencies": { "@vitejs/plugin-react": "^4.2.0", "autoprefixer": "^10.4.16", "postcss": "^8.4.31", "tailwindcss": "^3.3.5", "vite": "^5.0.0" }',
    '}'
  ].join('\n'),

  "frontend/vite.config.js": [
    "import { defineConfig } from 'vite'; import react from '@vitejs/plugin-react';",
    "export default defineConfig({ plugins: [react()] });"
  ].join('\n'),

  "frontend/tailwind.config.js": [
    "export default { content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'], theme: { extend: {} }, plugins: [] };"
  ].join('\n'),

  "frontend/postcss.config.js": [
    "export default { plugins: { tailwindcss: {}, autoprefixer: {} } };"
  ].join('\n'),

  "frontend/index.html": [
    "<!doctype html><html lang='en'><head><meta charset='UTF-8' /><meta name='viewport' content='width=device-width, initial-scale=1.0' /><title>Complaints</title></head><body class='bg-gray-50 text-gray-800 font-sans antialiased'><div id='root'></div><script type='module' src='/src/main.jsx'></script></body></html>"
  ].join('\n'),

  "frontend/src/index.css": [
    "@tailwind base; @tailwind components; @tailwind utilities;",
    ".table-scroll::-webkit-scrollbar { width: 8px; height: 8px; } .table-scroll::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }",
    "@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } } .toast-animate { animation: slideIn 0.3s ease-out forwards; }"
  ].join('\n'),

  "frontend/src/main.jsx": [
    "import React from 'react'; import ReactDOM from 'react-dom/client'; import App from './App.jsx'; import './index.css';",
    "ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);"
  ].join('\n'),

  "frontend/src/App.jsx": [
    "import { useState, useEffect } from 'react'; import axios from 'axios';",
    "const API_URL = 'http://localhost:5000/api/complaints';",
    "export default function App() {",
    "  const [activeTab, setActiveTab] = useState('dashboard'); const [complaints, setComplaints] = useState([]); const [toast, setToast] = useState(null);",
    "  const [formData, setFormData] = useState({ name: '', title: '', description: '', category: 'Water', priority: 'Low', location: '', date: new Date().toISOString().split('T')[0] });",
    "  useEffect(() => { if (activeTab === 'dashboard') fetchComplaints(); }, [activeTab]);",
    "  const showToast = (message, type = 'success') => { setToast({ message, type }); setTimeout(() => setToast(null), 3000); };",
    "  const fetchComplaints = async () => { try { const res = await axios.get(API_URL); setComplaints(res.data); } catch (err) { showToast('Failed to fetch', 'error'); } };",
    "  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });",
    "  const handleSubmit = async (e) => { e.preventDefault(); try { await axios.post(API_URL, formData); showToast('Added!'); setFormData({ name: '', title: '', description: '', category: 'Water', priority: 'Low', location: '', date: new Date().toISOString().split('T')[0] }); setActiveTab('dashboard'); } catch (err) { showToast('Error', 'error'); } };",
    "  const updateStatus = async (id, newStatus) => { try { await axios.put(API_URL + '/' + id + '/status', { status: newStatus }); showToast('Updated'); fetchComplaints(); } catch (err) { showToast('Error', 'error'); } };",
    "  const deleteComplaint = async (id) => { if (!window.confirm('Delete?')) return; try { await axios.delete(API_URL + '/' + id); showToast('Deleted'); fetchComplaints(); } catch (err) { showToast('Error', 'error'); } };",
    "  const getBadge = (p) => { const colors = { 'High': 'bg-red-100 text-red-800', 'Medium': 'bg-orange-100 text-orange-800', 'Low': 'bg-green-100 text-green-800' }; return 'px-2 inline-flex text-xs leading-5 font-semibold rounded-full ' + (colors[p] || 'bg-gray-100 text-gray-800'); };",
    "  return (",
    "    <><nav className='bg-white shadow-sm border-b'><div className='max-w-7xl mx-auto px-4'><div className='flex justify-between h-16'><div className='flex items-center'><span className='text-xl font-bold text-indigo-600'>ResolveIt</span></div><div className='flex items-center space-x-4'><button onClick={() => setActiveTab('dashboard')} className={'px-3 py-2 rounded-md text-sm ' + (activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500')}>Dashboard</button><button onClick={() => setActiveTab('form')} className={'px-3 py-2 rounded-md text-sm ' + (activeTab === 'form' ? 'bg-indigo-50 text-indigo-700' : 'text-gray-500')}>New Complaint</button></div></div></div></nav>",
    "      <main className='max-w-7xl mx-auto px-4 py-8'>",
    "        {activeTab === 'dashboard' && (<div><div className='flex justify-between mb-6'><h1 className='text-2xl font-semibold'>Complaints</h1><button onClick={() => setActiveTab('form')} className='bg-indigo-600 text-white px-4 py-2 rounded-md text-sm'>+ Raise Ticket</button></div><div className='bg-white shadow rounded-lg border table-scroll overflow-x-auto'><table className='min-w-full divide-y'><thead className='bg-gray-50'><tr><th className='px-6 py-3 text-left text-xs text-gray-500 uppercase'>User</th><th className='px-6 py-3 text-left text-xs text-gray-500 uppercase'>Issue</th><th className='px-6 py-3 text-left text-xs text-gray-500 uppercase'>Priority</th><th className='px-6 py-3 text-left text-xs text-gray-500 uppercase'>Status</th><th className='px-6 py-3 text-right text-xs text-gray-500 uppercase'>Actions</th></tr></thead><tbody className='divide-y'>{complaints.length === 0 ? <tr><td colSpan='5' className='px-6 py-8 text-center text-gray-500'>No complaints.</td></tr> : complaints.map(c => <tr key={c._id}><td className='px-6 py-4 font-medium text-sm'>{c.name}</td><td className='px-6 py-4 text-sm'><div>{c.title}</div><div className='text-gray-500'>{c.category}</div></td><td className='px-6 py-4'><span className={getBadge(c.priority)}>{c.priority}</span></td><td className='px-6 py-4'><select value={c.status} onChange={(e) => updateStatus(c._id, e.target.value)} className='text-sm border-gray-300 rounded'><option>Pending</option><option>In Progress</option><option>Resolved</option></select></td><td className='px-6 py-4 text-right'><button onClick={() => deleteComplaint(c._id)} className='text-red-600 text-sm'>Delete</button></td></tr>)}</tbody></table></div></div>)}",
    "        {activeTab === 'form' && (<div className='max-w-2xl mx-auto bg-white shadow rounded-lg border p-6'><h2 className='text-2xl font-semibold mb-6'>Submit a Complaint</h2><form onSubmit={handleSubmit} className='space-y-6'><div className='grid grid-cols-2 gap-6'><div><label className='block text-sm'>Name</label><input type='text' name='name' value={formData.name} onChange={handleInputChange} required className='mt-1 block w-full border rounded-md py-2 px-3' /></div><div><label className='block text-sm'>Location</label><input type='text' name='location' value={formData.location} onChange={handleInputChange} className='mt-1 block w-full border rounded-md py-2 px-3' /></div></div><div><label className='block text-sm'>Title</label><input type='text' name='title' value={formData.title} onChange={handleInputChange} required className='mt-1 block w-full border rounded-md py-2 px-3' /></div><div className='grid grid-cols-2 gap-6'><div><label className='block text-sm'>Category</label><select name='category' value={formData.category} onChange={handleInputChange} className='mt-1 block w-full border rounded-md py-2 px-3'><option>Water</option><option>Electricity</option><option>Internet</option><option>Infrastructure</option><option>Canteen</option></select></div><div><label className='block text-sm'>Priority</label><select name='priority' value={formData.priority} onChange={handleInputChange} className='mt-1 block w-full border rounded-md py-2 px-3'><option>Low</option><option>Medium</option><option>High</option></select></div></div><div className='flex justify-end space-x-3'><button type='button' onClick={() => setActiveTab('dashboard')} className='border rounded-md py-2 px-4 text-sm'>Cancel</button><button type='submit' className='bg-indigo-600 text-white rounded-md py-2 px-4 text-sm'>Submit</button></div></form></div>)}",
    "      </main>",
    "      {toast && <div className='fixed bottom-5 right-5 z-50'><div className={'text-white px-4 py-3 rounded shadow-lg text-sm ' + (toast.type === 'success' ? 'bg-green-600' : 'bg-red-600')}>{toast.message}</div></div>}</>",
    "  );",
    "}"
  ].join('\n')
};

const baseDir = path.join(__dirname, 'campus_mern_stack');
if (!fs.existsSync(baseDir)) fs.mkdirSync(baseDir);

for (const [filePath, content] of Object.entries(files)) {
  const fullPath = path.join(baseDir, filePath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(fullPath, content.trim());
}

console.log("✅ BOOM! 'campus_mern_stack' folder generated successfully!");