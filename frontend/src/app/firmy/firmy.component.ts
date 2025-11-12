import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';

interface Company {
  id: string;
  name: string;
  description: string;
  logo: string;
  category: string;
  rating: number;
}

@Component({
  selector: 'app-firmy',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './firmy.component.html',
  styleUrls: ['./firmy.component.css']
})
export class FirmyComponent implements OnInit {
  companies: Company[] = [
    { id: '1', name: 'Paterns', description: 'Opis firmy', logo: 'https://paterns.com/wp-content/uploads/2022/10/logo-paterns.svg', category: 'Moda', rating: 5 },
    { id: '2', name: 'Ja tu tylko szyję', description: 'Opis firmy', logo: 'assets/firmaB.png', category: 'Moda', rating: 4 },
    { id: '3', name: 'Firma ...', description: 'Opis firmy', logo: 'assets/codeme.png', category: 'Jedzenie', rating: 3 },
    { id: '4', name: 'Firma ...', description: 'Opis firmy', logo: 'assets/codeme.png', category: 'Rękodzieło', rating: 4 },
    { id: '5', name: 'Mebluj.pl', description: 'Opis firmy', logo: 'assets/codeme.png', category: 'Meble', rating: 4 },
  ];

  filtered: Company[] = [];
  activeCategory: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.activeCategory = params['category'] || null;
      this.applyFilter();
    });
  }

  clearFilter() {
    this.activeCategory = null;
    this.applyFilter();
  }

  private applyFilter() {
    if (this.activeCategory) {
      const norm = this.activeCategory.toLowerCase();
      this.filtered = this.companies.filter(c => c.category.toLowerCase() === norm);
    } else {
      this.filtered = this.companies;
    }
  }
}
