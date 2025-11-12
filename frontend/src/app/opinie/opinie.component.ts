import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ReviewsService, Review } from '../services/reviews.service';

@Component({
  selector: 'app-opinie',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './opinie.html',
  styleUrls: ['./opinie.css']
})
export class OpinieComponent implements OnInit {
  success = ''; // komunikat o sukcesie

  firmId = '1';
  author = '';
  rating = 5;
  comment = '';

  reviews: Review[] = [];
  loading = false;
  pending = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private reviewsService: ReviewsService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(p => {
      const id = p.get('id');
      if (id) {
        this.firmId = id;
        this.load();
      }
    });
  }

  load() {
    this.loading = true;
    this.error = '';

    // Pobierz opinie z backendu
    this.reviewsService.list(this.firmId).subscribe({
      next: (data) => {
        this.reviews = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Błąd pobierania opinii:', err);
        this.error = 'Nie udało się pobrać opinii.';
        this.loading = false;
      }
    });
  }

  submit() {
    if (!this.author.trim() || !this.comment.trim()) return;

    this.pending = true;
    this.error = '';

    const payload = {
      author: this.author.trim(),
      rating: this.rating,
      comment: this.comment.trim()
    };

    // Wyślij opinię do backendu
    this.reviewsService.add(this.firmId, payload).subscribe({
      next: (newReview) => {
        console.log('✅ Dodano opinię:', newReview);
        this.reviews.unshift(newReview); // dodaj na początek listy
        this.author = '';
        this.rating = 5;
        this.comment = '';
        this.pending = false;
        this.success = '✅ Opinia została dodana.';
        setTimeout(() => (this.success = ''), 3000);
      },
      error: (err) => {
        console.error('Błąd dodawania opinii:', err);
        this.error = 'Nie udało się dodać opinii.';
        this.pending = false;
      }
    });
  }

  remove(review: Review) {
    if (!confirm('Czy na pewno chcesz usunąć tę opinię?')) return;

    this.reviewsService.delete(this.firmId, review.id).subscribe({
      next: () => {
        this.reviews = this.reviews.filter(r => r.id !== review.id);
        console.log(`🗑 Usunięto opinię ${review.id}`);
        this.success = '🗑️ Opinia została usunięta.';
        setTimeout(() => (this.success = ''), 3000);
      },
      error: (err) => {
        console.error('Błąd usuwania opinii:', err);
        this.error = 'Nie udało się usunąć opinii.';
      }
    });
  }
}
