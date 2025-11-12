import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { FirmyComponent } from './firmy/firmy.component';
import { OpinieComponent } from './opinie/opinie.component';
import { GoogleMapComponent } from './map/component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'map', component: GoogleMapComponent },
  { path: 'firmy', component: FirmyComponent },
  { path: 'firmy/:id/opinie', component: OpinieComponent },
  { path: '**', redirectTo: '' }
];
