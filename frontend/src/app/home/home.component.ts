import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [CommonModule, FormsModule, RouterLink]
})
export class HomeComponent {
  constructor(private router: Router) {}

  searchText: string = '';

  categories = [
    {name: 'Tekstylia', image: 'assets/tekstylia.png'},
    {name: 'Rękodzieło', image: 'assets/rękodzieło.webp'},
    {name: 'Meble', image: 'assets/meble.png'},
    {name: 'Zabawki', image: 'assets/zabawki.png'},
    {name: 'Naturalne kosmetyki', image: 'assets/naturalnekosmetyki.webp'},
    {name: 'Polska żywność', image: 'assets/zywnosc.png'},
    {name: 'Biżuteria', image: 'assets/tekstylia.png'},
    {name: 'Ceramika', image: 'assets/rękodzieło.webp'},
    {name: 'Sztuka', image: 'assets/meble.png'},
    {name: 'Książki', image: 'assets/naturalnekosmetyki.webp'},
    {name: 'Odzież', image: 'assets/zabawki.png'},
    {name: 'Akcesoria domowe', image: 'assets/tekstylia.png'},
    {name: 'Rośliny', image: 'assets/rękodzieło.webp'},
    {name: 'Świece i zapachy', image: 'assets/meble.png'},
    {name: 'Zabawki edukacyjne', image: 'assets/zabawki.png'},
    {name: 'Papeteria', image: 'assets/meble.png'}
  ];

  companies = [
    { id: '1', name: 'TekstyliaPol', category: 'Tekstylia' },
    { id: '2', name: 'ArtRękodzieło', category: 'Rękodzieło' },
    { id: '3', name: 'MebleMax', category: 'Meble' },
    { id: '4', name: 'Zabawkolandia', category: 'Zabawki' },
    { id: '5', name: 'EkoKosmetyki', category: 'Naturalne kosmetyki' },
    { id: '6', name: 'Polska Smakuje', category: 'Polska żywność' }
  ];

  selectedCategory: any = null;
  filteredCompanies: any[] = [];

  get filteredCategories() {
    return this.categories.filter(cat =>
      cat.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // NAWIGACJA
  goToMap() {
    this.router.navigate(['/map']);
  }

  goToFirms() {
    this.router.navigate(['/firmy']);
  }

  // Logika filtrowania
  onCategoryClick(cat: any) {
    this.router.navigate(['/firmy'], { queryParams: { category: cat.name } });
  }

  filterCompanies(categoryName: string) {
    this.filteredCompanies = this.companies.filter(
      company => company.category.toLowerCase() === categoryName.toLowerCase()
    );
  }

  onSearchChange() {
    if (this.searchText.trim() !== '') {
      this.filterCompanies(this.searchText);
    } else {
      this.filteredCompanies = [];
    }
  }

  onRightButtonClick() { alert('To będzie później'); }
  onLeftButtonClick()  { alert('To będzie później :)'); }
}
