import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface Review {
  author: string;
  rating: number;
  comment: string;
  created_at?: string;
}

@Component({
  selector: 'app-opinie',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './opinie.html',
  styleUrls: ['./opinie.css']
})
export class OpinieComponent {
  firmId = '1';
  author = '';
  rating = 5;
  comment = '';

  reviews: Review[] = [];
  loading = false;
  pending = false;
  error = '';

  constructor(private route: ActivatedRoute) {}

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
    // TODO: podłącz ReviewsService do backendu
    this.loading = false;
  }

  submit() {
    if (!this.author.trim() || !this.comment.trim()) return;
    // TODO: wywołanie ReviewsService.add(...)
    const newReview: Review = {
      author: this.author.trim(),
      rating: this.rating,
      comment: this.comment.trim(),
      created_at: new Date().toISOString()
    };
    this.reviews.unshift(newReview);
    this.author = ''; this.rating = 5; this.comment = '';
  }
}
