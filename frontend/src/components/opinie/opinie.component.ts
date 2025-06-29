import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // <-- DODAJ TO

interface Opinia {
  marka: string;
  jakosc: number;
  obsluga: number;
  cena: number;
  komentarz: string;
}

@Component({
  selector: 'app-opinie',
  standalone: true,
  imports: [FormsModule, CommonModule], // <-- DODAJ CommonModule
  templateUrl: './opinie.html',
  styleUrls: ['./opinie.css']
})
export class OpinieComponent {
  opinia: Opinia = {
    marka: '',
    jakosc: 0,
    obsluga: 0,
    cena: 0,
    komentarz: ''
  };

  opinie: Opinia[] = [];

  hoverJakosc = 0;
  hoverObsluga = 0;
  hoverCena = 0;

  dodajOpinie() {
    if (
      this.opinia.marka &&
      this.opinia.jakosc > 0 &&
      this.opinia.obsluga > 0 &&
      this.opinia.cena > 0
    ) {
      this.opinie.push({ ...this.opinia });
      this.opinia = {
        marka: '',
        jakosc: 0,
        obsluga: 0,
        cena: 0,
        komentarz: ''
      };
    }
  }
}
