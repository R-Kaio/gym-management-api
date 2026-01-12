const express = require('express');
const router = express.Router();
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');

const JWT_SECRET = process.env.JWT_SECRET || 'secret_gym_key_123';

// Listar todos os usuários 
router.get('/', asyncHandler(async (req, res) => {
    const users = await User.find().select('-passwordHash');
    res.json({ success: true, data: users });
}));

// Buscar usuário por ID
router.get('/:id', asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id).select('-passwordHash');
    if (!user) {
        return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, data: user });
}));

// Registrar novo funcionário/admin
router.post('/register', asyncHandler(async (req, res) => {
    const { name, email, password, phone, role } = req.body;

    if (!name || !email || !password || !phone) {
        return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    // Criptografar senha antes de salvar
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    try {
        let user = new User({
            name,
            email,
            passwordHash,
            phone,
            role: role || 'instructor',
        });

        user = await user.save();

        res.status(201).json({ success: true, message: "User created!", data: { email: user.email } });
    } catch (error) {   
    res.status(500).json({ success: false, message: error.message });
    }
}));

// Login 
router.post('/login', asyncHandler(async (req, res) => {
    const { name, password } = req.body;

    const user = await User.findOne({ name });

    if (!user) {
        return res.status(400).json({ success: false, message: "User not found" });
    }

    if (user && bcrypt.compareSync(password, user.passwordHash)) {
        const token = jwt.sign(
            { userId: user.id, role: user.role },
            JWT_SECRET,
            { expiresIn: '30d' }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: { user: { email: user.email, name: user.name, role: user.role, id: user.id }, token: token }
        });
    } else {
        res.status(400).json({ success: false, message: "Incorrect password" });
    }
}));


// Deletar usuário 
router.delete('/:id', asyncHandler(async (req, res) => {                                                                
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ success: false, message: "User not found" });

        res.json({ success: true, message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}));

module.exports = router;

