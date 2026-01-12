const express = require('express');
const router = express.Router();
const Plan = require('../models/plan');
const asyncHandler = require('express-async-handler');

// Listar todos os planos
router.get('/', asyncHandler(async (req, res) => {
    try {
        const plans = await Plan.find().sort({'price': 1});
        res.json({ sucess: true, message: "Plans retrieved successfully", data: plans });} catch (error) {
            res.status(500).json({ sucess: false, message: error.messsage });
        }
}));

// Buscar plano pelo ID
router.get('/:id', asyncHandler(async (req, res) => {
    try {
        const plan = await Plan.findById(req.params.id);
        if (!plan) return res.status(404).json({ sucess: false, message: "Plan not found" });

        res.json({ sucess: true, message: "Plan retrieved successfully", data: plan });
    } catch (error) {
        res.status(500).json({ sucess: false, message: error.messsage });
    }
}));

// Criar novo plano
router.post('/', asyncHandler(async (req, res) => {
    const { name, description, price, durationMonths } = req.body;

    if (!name || !price ) {
        return res.status(400).json({ sucess: false, message: "Name and Price are required" });
    } try {
        const plan = new Plan({ name, description, price, durationMonths });
        await plan.save();
        res.status(201).json({ sucess: true, message: "Plan created successfully", data: plan });
    } catch (error) {
        res.status(500).json({ sucess: false, message: error.messsage });
    }
}));

// Atualizar plano 
router.put('/:id', asyncHandler(async (req, res) => {
    const { name, description, price, durationMonths } = req.body;

    try {
        const plan = await Plan.findByIdAndUpdate(
            req.params.id,
            { name, price, durationMonths, description },
            { new: true }
        );

        if (!updatePlan) return res.status(404).json({ sucess: false, message: "Plan not found" });

        res.json({ sucess: true, message: "Plan updated successfully", data: plan });
    } catch (error) {
        res.status(500).json({ sucess: false, message: error.messsage });
    }
}));

// Deletar plano
router.delete('/:id', asyncHandler(async (req, res) => {
    try {
        // TODO: Futuramente, verificar se ainda há alunos usando esse plano antes de deletar.
        const plan = await Plan.findByIdAndDelete(req.params.id);
        if (!plan) return res.status(404).json({ sucess: false, message: "Plan not found" });

        res.json({ sucess: true, message: "Plan deleted successfully" });
    } catch (error) {
        res.status(500).json({ sucess: false, message: error.messsage });   
    }
}));

module.exports = router;