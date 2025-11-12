const express = require('express');
const router = express.Router();
const Review = require('../models/review.model');

// 📖 Pobierz opinie danej firmy
router.get('/firms/:firmId/reviews', async (req, res) => {
    try {
        const firmId = req.params.firmId;
        const reviews = await Review.find({firm_id: firmId}).sort({created_at: -1});
        res.json(reviews);
    } catch (err) {
        console.error('Błąd pobierania opinii:', err);
        res.status(500).json({error: 'Błąd pobierania opinii'});
    }
});

// ➕ Dodaj nową opinię
router.post('/firms/:firmId/reviews', async (req, res) => {
    try {
        const firmId = req.params.firmId;
        const {author, rating, comment} = req.body;
        const newReview = new Review({firm_id: firmId, author, rating, comment});
        await newReview.save();
        console.log('💾 Dodano opinię:', newReview);
        res.status(201).json(newReview);
    } catch (err) {
        console.error('Błąd dodawania opinii:', err);
        res.status(500).json({error: 'Błąd dodawania opinii'});
    }
});

// 🗑 Usuń opinię
router.delete('/firms/:firmId/reviews/:reviewId', async (req, res) => {
    try {
        const {firmId, reviewId} = req.params;
        await Review.deleteOne({_id: reviewId, firm_id: firmId});
        console.log(`🗑 Usunięto opinię ${reviewId} dla firmy ${firmId}`);
        res.json({message: 'Opinia usunięta'});
    } catch (err) {
        console.error('Błąd usuwania opinii:', err);
        res.status(500).json({error: 'Błąd usuwania opinii'});
    }
});

module.exports = router;