const mongoose = require('mongoose');

const memberSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    email: {
        type: String,
        default: ''
    },
    imageUrl: {
        type: String,
        default: ''
    },
    planId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Plan',
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'pending'],
        default: 'active'
    },
    joinDate: {
        type: Date,
        default: Date.now
    },
    nextPaymentDate: {
        type: Date,
    }
});

module.exports = mongoose.model('Member', memberSchema);
    
