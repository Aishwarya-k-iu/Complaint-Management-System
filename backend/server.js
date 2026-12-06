const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/complaint_system';

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully'))
    .catch(err => {
        console.error('MongoDB Connection Error:', err.message);
    });

const Complaint = require('./models/Complaint');

// --- API ROUTES ---

// GET: Fetch all complaints (including soft-deleted records)
app.get('/api/complaints', async (req, res) => {
    try {
        const complaints = await Complaint.find().sort({ date: -1 });
        res.json(complaints);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch complaints" });
    }
});

// POST: Add new complaint
app.post('/api/complaints', async (req, res) => {
    try {
        const newComplaint = new Complaint(req.body);
        const savedComplaint = await newComplaint.save();
        res.status(201).json(savedComplaint);
    } catch (err) {
        res.status(400).json({ error: "Failed to add complaint" });
    }
});

// PUT: Update status
app.put('/api/complaints/:id/status', async (req, res) => {
    try {
        const updated = await Complaint.findByIdAndUpdate(
            req.params.id, 
            { status: req.body.status },
            { new: true }
        );
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: "Failed to update status" });
    }
});

// DELETE: Soft delete a complaint by updating status to 'Deleted'
// This keeps the complaint saved in your MongoDB file
app.delete('/api/complaints/:id', async (req, res) => {
    try {
        const updated = await Complaint.findByIdAndUpdate(
            req.params.id,
            { status: 'Deleted' },
            { new: true }
        );
        res.json({ 
            message: "Deleted successfully", 
            name: updated.name,
            updated 
        });
    } catch (err) {
        res.status(400).json({ error: "Failed to delete" });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});