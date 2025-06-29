import { Routes } from '@angular/router';
import { GoogleMapComponent } from './map/component';
import { HomeComponent } from '../components/home/home.component';
import { OpinieComponent } from '../components/opinie/opinie.component';
import { FirmyComponent } from '../components/firmy/firmy.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'map', component: GoogleMapComponent },
  { path: 'opinie', component: OpinieComponent },
  { path: 'firmy', component: FirmyComponent },
  { path: '**', redirectTo: '' }
];
