import { Component } from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './component.html',
  imports: [
    RouterOutlet
  ],
  styleUrls: ['./component.css']
})
export class AppComponent {}
