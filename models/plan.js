const mongoose = require('mongoose');

const planSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String, 
        default: ''
    },
    price: {
        type: Number,
        required: true
    },
    durationMonths: {
        type: Number,
        required: true,
        default: 1
    },
    createdOn: {
        type: Date,
        default: Date.now
    }
});

module .exports = mongoose.model('Plan', planSchema);