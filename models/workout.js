const mongoose = require('mongoose');
const member = require('./member');

const workoutSchema = mongoose.Schema({
    memberId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Member',
        required: true
    },
    instructorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false
    }, 
    name: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    exercises: [{
        exerciseName: { type: String, required: true },
        sets: { type: Number, required: true }, // séries
        reps: { type: String, required: true }, // repetições
        weights: { type: String, default: '' }, // carga
        restSeconds: { type: Number, default: 60 } // descanso 
    }],
    isActive: {
        type: Boolean,
        default: true
    },
    createdOn: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Workout', workoutSchema);