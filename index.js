const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
const asyncHandler = require('express-async-handler');
const dotenv = require('dotenv');
dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: '*' }));
app.use(bodyParser.json());

// Configuração de pastas estáticas 
app.use('/image/members', express.static('public/members'));     
app.use('/image/instructors', express.static('public/instructors'));
app.use('/image/plans', express.static('public/plans'));
app.use('/workouts', require('./routes/workout'));         

const URL = process.env.MONGO_URL;
mongoose.connect(URL);
const db = mongoose.connection;
db.on('error', (error) => console.error(error));
db.once('open', () => console.log('Connected to Database'));

// Routes
app.use('/users', require('./routes/user'));                 // Admins e Staff
app.use('/members', require('./routes/member'));             // Alunos
app.use('/plans', require('./routes/plan'));                 // Planos de adesão (Mensal, Anual...)
app.use('/workouts', require('./routes/workout'));           // Fichas de treino

// Routes futuras
// app.use('/subscriptions', require('./routes/subscription')); // Matrículas ativas (substitui orders)
// app.use('/classes', require('./routes/class'));              // Aulas (Zumba, Pilates, etc.)
// app.use('/checkins', require('./routes/checkin'));           // Controle de acesso/presença
// app.use('/payments', require('./routes/payment'));           // Histórico de pagamentos
// app.use('/notification', require('./routes/notification'));  // Avisos gerais

// Rota de teste
app.get('/', asyncHandler(async (req, res) => {
    res.json({ success: true, message: 'Gym API working successfully', data: null });
}));

// Global error handler
app.use((error, req, res, next) => {
    res.status(500).json({ success: false, message: error.message, data: null });
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});