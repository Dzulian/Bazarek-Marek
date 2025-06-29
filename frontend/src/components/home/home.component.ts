import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [CommonModule, FormsModule, RouterModule]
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
    {name: 'Papeteria', image: 'assets/meble.png'},
    {name: 'Akcesoria domowe', image: 'assets/tekstylia.png'},
    {name: 'Rośliny', image: 'assets/rękodzieło.webp'},
    {name: 'Świece i zapachy', image: 'assets/meble.png'},
    {name: 'Zabawki edukacyjne', image: 'assets/zabawki.png'},
    {name: 'Papeteria', image: 'assets/meble.png'}

  ];

  companies = [
    { name: 'TekstyliaPol', category: 'Tekstylia' },
    { name: 'ArtRękodzieło', category: 'Rękodzieło' },
    { name: 'MebleMax', category: 'Meble' },
    { name: 'Zabawkolandia', category: 'Zabawki' },
    { name: 'EkoKosmetyki', category: 'Naturalne kosmetyki' },
    { name: 'Polska Smakuje', category: 'Polska żywność' },

  ];

  selectedCategory: any = null;
  filteredCompanies: any[] = [];

  // Filtrowanie kategorii
  get filteredCategories() {
    return this.categories.filter(cat =>
      cat.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  goToMap() {
    this.router.navigate(['/map']);
  }

  // Po kliknięciu w kategorię
  onCategoryClick(cat: any) {
    this.selectedCategory = cat;
    this.filterCompanies(cat.name);
  }

  // Filtrowanie firm po nazwie kategorii
  filterCompanies(categoryName: string) {
    this.filteredCompanies = this.companies.filter(
      company => company.category.toLowerCase() === categoryName.toLowerCase()
    );
  }

  // Filtrowanie firm po wpisaniu w wyszukiwarkę
  onSearchChange() {
    if (this.searchText.trim() !== '') {
      this.filterCompanies(this.searchText);
    } else {
      this.filteredCompanies = [];
    }
  }

  onRightButtonClick() {
    alert("To będzie później")
  }

  onLeftButtonClick() {
    alert("To będzie później :)")
  }
}
