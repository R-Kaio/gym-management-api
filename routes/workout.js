const express = require('express');
const router = express.Router();
const Workout = require('../models/workout');
const Member = require('../models/member');
const asyncHandler = require('express-async-handler');
const workout = require('../models/workout');


// Lista todos os treinos (admin)
router.get('/', asyncHandler(async (req, res) => {
    try {
        const workouts = await Workout.find().populate('memberId', 'name');
        res.json({ success: true, message: "Workouts retrieved successfully", data: workouts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }  
}));

// Buscar treino de um aluno específico 
router.get('/member:id', asyncHandler(async (req, res) => {
    try {
        const memberId = req.params.id;
        const workouts = await Workout.find({ memberId: memberId, isActive: true });

        if (!workouts) {
            return res.status(404).json({ success: false, message: "No workouts found for this member" });
        }
        res.json({ success: true, message: "Member workouts retrieved", data: workouts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));

// Criar uma ficha de treino
router.post('/', asyncHandler(async (req, res) => {
    const { memberId, name, description, exercises } = req.body;

    if (!memberId || !name || !exercises){
        return res.status(400).json({ success: false, message: "Member ID, Name, and Exercises are required" });
    } 
    try {
        const member = await Member.findById(memberId);
        if (!member) {
            return res.status(400).json({ success: false, message: "Invalid member ID" });
        }

        const newWorkout = new Workout({
            memberId,
            name,
            description,
            exercises
        });

        await newWorkout.save();
        res.status(201).json({ success: true, message: "Workout created successfully", data: newWorkout });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));

// Adicionar um exercício a uma ficha de treino existente
router.put('/add-exercises/:id', asyncHandler(async (req, res) => {
    const workoutId = req.params.id;
    const { exerciseName, sets, reps, weight, restSeconds } = req.body;

    try {
        const workout = await Workout.findById(workoutId);
        if (!workout) {
            return res.status(404).json({ success: false, message: "Workout not found" });
        }

        const newExercise = { exerciseName, sets, reps, weight, restSeconds };

        workout.exercises.push(newExercise);

        await workout.save();
        res.json({ success: true, message: "Exercise added successfully", data: workout });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }   
}));

// Deletar treino
router.delete('/:id', asyncHandler(async (req, res) => {
    try {
        const workout = await Workout.findByIdAndDelete(req.params.id);
        if (!workout) {
            return res.status(404).json({ success: false, message: "Workout not found" });
        }
        res.json({ success: true, message: "Workout deleted successfully." });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));

module.exports = router;