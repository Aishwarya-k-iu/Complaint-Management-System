const mongoose = require('mongoose');
const ComplaintSchema = new mongoose.Schema({
    name: { type: String, required: true }, title: { type: String, required: true },
    description: { type: String }, category: { type: String, default: 'Infrastructure' },
    priority: { type: String, default: 'Low' }, location: { type: String },
    status: { type: String, default: 'Pending' }, date: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Complaint', ComplaintSchema);