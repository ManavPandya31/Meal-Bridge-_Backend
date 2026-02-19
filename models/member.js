const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
    name: String,
    contact: String,
    email: String,
    education: String,
    resumePath: String,
}, { timestamps: true });

module.exports = mongoose.model('Member', memberSchema);
