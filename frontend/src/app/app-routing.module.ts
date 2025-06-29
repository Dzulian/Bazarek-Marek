import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GoogleMapComponent } from './map/component';
import {HomeComponent} from '../components/home/home.component';


const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'map', component: GoogleMapComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
