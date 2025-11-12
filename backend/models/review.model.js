const mongoose = require('mongoose');

//  Schemat danych przechowywanych w kolekcji "reviews"
const reviewSchema = new mongoose.Schema({
    firm_id: {
        type: String,
        required: true   // każda opinia musi być powiązana z firmą
    },
    author: {
        type: String,
        required: true   // autor musi być podany
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5            // oceny od 1 do 5
    },
    comment: {
        type: String,
        required: true,
        maxlength: 1000
    },
    created_at: {
        type: Date,
        default: Date.now // automatycznie przypisuje bieżącą datę
    }
});

// 📦 Utworzenie i eksport modelu do użycia w routes
module.exports = mongoose.model('Review', reviewSchema);