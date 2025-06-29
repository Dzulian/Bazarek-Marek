import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Category {
  name: string;
  image: string;
}

interface Company {
  name: string;
  description: string;
  logo: string;
  category: string;
  rating: number; // Dodane pole dla oceny (1-5)
}

@Component({
  selector: 'app-firmy',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './firmy.component.html',
  styleUrls: ['./firmy.component.css']
})
export class FirmyComponent {
  categories: Category[] = [
    { name: 'Moda', image: 'assets/moda.png' },
    { name: 'Meble', image: 'assets/meble.png' },
    { name: 'Jedzenie', image: 'assets/zywnosc.png' }
  ];

  companies: Company[] = [
    {
      name: 'Paterns',
      description: 'Opis firmy',
      logo: 'https://paterns.com/wp-content/uploads/2022/10/logo-paterns.svg',
      category: 'Moda',
      rating: 5
    },
    {
      name: 'Ja tu tylko szyję',
      description: 'Opis firmy',
      logo: 'assets/firmaB.png',
      category: 'Moda',
      rating: 4
    },
    {
      name: 'Firma ...',
      description: 'Opis firmy',
      logo: 'assets/codeme.png',
      category: 'Jedzenie',
      rating: 3
    },
    {
      name: 'Firma ...',
      description: 'Opis firmy',
      logo: 'assets/codeme.png',
      category: 'Jedzenie',
      rating: 4
    },
    {
      name: 'Firma ...',
      description: 'Opis firmy',
      logo: 'assets/codeme.png',
      category: 'Jedzenie',
      rating: 2
    },
    {
      name: 'Firma ...',
      description: 'Opis firmy',
      logo: 'assets/codeme.png',
      category: 'Jedzenie',
      rating: 5
    },
    {
      name: 'Firma ...',
      description: 'Opis firmy',
      logo: 'assets/codeme.png',
      category: 'Jedzenie',
      rating: 3
    }
  ];

  goToMap() {
    window.location.href = '/map';
  }
}
