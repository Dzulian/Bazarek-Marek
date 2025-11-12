const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();

// Middleware - rzeczy, które dzieją się po drodze (przed żądaniem do API)
app.use(cors());
app.use(bodyParser.json());

// Połączenie z MongoDB Atlas
const MONGO_URI = "mongodb+srv://bazarek_user:4386jsRtwO5inbJv@cluster0.cjk8rpc.mongodb.net/bazarek";

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Połączono z MongoDB Atlas!'))
    .catch(err => console.error('❌ Błąd połączenia z MongoDB:', err));

// Import routera z opiniami
const reviewRoutes = require('./routes/reviews.routes');

// Podłącz router pod /api
app.use('/api', reviewRoutes);

// Endpoint testowy
app.get('/', (req, res) => {
    res.send('✅ API działa! Wykorzystaj /api/firms/:firmId/reviews');
});

// Uruchom serwer
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Backend działa na http://localhost:${PORT}`);
});