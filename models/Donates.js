const mongoose = require("mongoose");

const Donates = new mongoose.Schema({
    donorName: { type: String, required: true },
    phone: { type: Number, required: true },
    address: { type: String, required: true },
    addressLink: { type: String, default: null },
   

    foodDetails: [{
        foodType: String,
        people: Number,
        image: { type: String }
    }],

    status: {
        type: String,
        enum: ['pending', 'accepted'],
        default: 'pending'
    },
    acceptedBy: {
        type: String,
        default: null
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});


module.exports = mongoose.model("Donates", Donates);