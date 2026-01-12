const express = require('express');
const router = express.Router();
const Member = require('../models/member');
const Plan = require('../models/plan');
const { uploadMember } = require ('../uploadFile');
const asyncHandler = require('express-async-handler');
const { route } = require('./plan');

// Lista todos os alunos + dados dos planos
router.get('/', asyncHandler(async (req, res) => {
    try {
        const members = await Member.find()
        .populate('planId', 'name price')
        .sort({ 'joinDate': -1 });

        res.json({ success: true, message: "Members retrieved successfully", data: members });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));

// Buscar aluno por ID
router.get('/:id', asyncHandler(async (req, res) => {
    try {
        const member = await Member.findById(req.params.id).populate('planId');
        if (!member) return res.status(404).json({ success: false, message: "Member not found" });

        res.json({ success: true, message: "Member retrieved successfully", data: member });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));

// Criar aluno 
// ATENÇÃO: No Postman/Flutter envie como form-data, campo da imagem: 'image'
router.post('/', uploadMember.single('image'), asyncHandler(async (req, res) => {
    const { name, phone, email, planId, status } = req.body;

    const plan = await Plan.findById(planId);
    if (!plan) {
        return res.status(400).json({ success: false, message: "Invalid plan ID" });
    }
        let imageUrl = '';
        if (req.file) {
            imageUrl = `/image/members/${req.file.filename}`;
        } try {
            const newMember = new Member({
                name,
                phone,
                email,
                planId,
                imageUrl,
                status: status || 'active',
            });
            await newMember.save();
            res.status(201).json({ success: true, message: "Member created successfully", data: newMember });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
));

// Atualizar aluno
router.put('/:id', uploadMember.single('image'), asyncHandler(async (req, res) => {
    const { name, phone, email, planId, status } = req.body;
    const memberId = req.params.id;

    try {
        const member = await Member.findById(memberId);
        if (!member) {
            return res.status(404).json({ success: false, message: "Member not found" });}
            if (req.file) {
                member.imageUrl = `/images/members/${req.file.filename}`;
        }

        if (name) member.name = name;
        if (phone) member.phone = phone;
        if (email) member.email = email;
        if (planId) member.planId = planId;
        if (status) member.status = status;

         await member.save();
        res.json({ success: true, message: "Member updated successfully.", data: null });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));

// Deletar aluno
router.delete('/:id', asyncHandler(async (req, res) => {
    try {
        const member = await Member.findByIdAndDelete(req.params.id);
        if (!member) {
            return res.status(404).json({ success: false, message: "Member not found" });}
            res.json({ success: true, message: "Member deleted successfully." });
        } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));

module.exports = router;