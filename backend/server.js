const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ——— Przykładowe dane ———
let companies = [
    { id: 1, name: 'Ekofirma', category: 'naturalne kosmetyki', location: 'Warszawa' },
    { id: 2, name: 'Rękodzieło.pl', category: 'rękodzieło', location: 'Kraków' }
];

let reviews = [];

// ——— Endpointy API ———

// Zwróć listę firm
app.get('/api/companies', (req, res) => {
    res.json(companies);
});

// Dodaj nową firmę
app.post('/api/companies', (req, res) => {
    const newCompany = req.body;
    newCompany.id = companies.length + 1;
    companies.push(newCompany);
    res.status(201).json(newCompany);
});

// === Opinie dla konkretnych firm ===

// Pobierz opinie
app.get('/api/firms/:firmId/reviews', (req, res) => {
    const firmId = req.params.firmId;
    const firmReviews = reviews.filter(r => r.firm_id === firmId);
    res.json(firmReviews);
});

// Dodaj opinię
app.post('/api/firms/:firmId/reviews', (req, res) => {
    const firmId = req.params.firmId;
    const { author, rating, comment } = req.body;

    const newReview = {
        id: reviews.length + 1,
        firm_id: firmId,
        author,
        rating,
        comment,
        created_at: new Date().toISOString()
    };

    reviews.push(newReview);
    console.log('✅ Dodano opinię:', newReview);
    res.status(201).json(newReview);
});

// Usuń opinię po firmie i identyfikatorze
app.delete('/api/firms/:firmId/reviews/:reviewId', (req, res) => {
    const { firmId, reviewId } = req.params;
    const index = reviews.findIndex(
        (r) => r.firm_id === firmId && r.id === parseInt(reviewId)
    );

    if (index === -1) {
        return res.status(404).json({ error: 'Opinia nie została znaleziona' });
    }

    reviews.splice(index, 1);
    console.log(`🗑 Usunięto opinię ${reviewId} dla firmy ${firmId}`);
    res.json({ message: 'Opinia usunięta' });
});

// Test API
app.get('/api/ping', (req, res) => {
    res.send('pong 🏓');
});

// Uruchom serwer
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Backend działa na http://localhost:${PORT}`);
});