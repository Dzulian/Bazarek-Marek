import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';
import {Observable} from 'rxjs';


export interface Review {
  id: number;
  firm_id: string;
  author: string;
  rating: number;
  comment: string;
  created_at: string;
}

@Injectable({providedIn: 'root'})
export class ReviewsService {
  private base = environment.apiUrl;

  constructor(private http: HttpClient) {
  }

  list(firmId: string): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.base}/firms/${firmId}/reviews`);
  }

  add(firmId: string, payload: { author: string; rating: number; comment: string; }): Observable<Review> {
    return this.http.post<Review>(`${this.base}/firms/${firmId}/reviews`, payload);
  }

  delete(firmId: string, reviewId: number): Observable<any> {
    return this.http.delete(`${this.base}/firms/${firmId}/reviews/${reviewId}`);
  }
}
