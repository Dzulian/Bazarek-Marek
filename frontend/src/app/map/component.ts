import { Component, AfterViewInit, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import * as L from 'leaflet';

@Component({
  selector: 'app-google-map',
  templateUrl: './component.html',
  standalone: true,
  styleUrls: ['./component.css'],
  imports: [RouterLink]
})
export class GoogleMapComponent implements AfterViewInit {
  private blueIcon = L.icon({
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  private redIcon = L.icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  private map!: L.Map;

  locations = [
    { lat: 52.237049, lng: 21.017532, title: 'Warszawa' },
    { lat: 50.064650, lng: 19.944980, title: 'Kraków' },
    { lat: 51.107883, lng: 17.038538, title: 'Wrocław' }
  ];

  ngAfterViewInit(): void {
    this.map = L.map('map').setView([52.237049, 21.017532], 6);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
    }).addTo(this.map);

    this.locations.forEach(loc => {
      L.marker([loc.lat, loc.lng], { icon: this.blueIcon }).addTo(this.map).bindPopup(loc.title);
    });

    setTimeout(() => this.map.invalidateSize(), 0);
  }

  @HostListener('window:resize')
  onResize() {
    if (this.map) this.map.invalidateSize();
  }

  locateMe() {
    if (!navigator.geolocation) {
      alert('Twoja przeglądarka nie wspiera geolokalizacji');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        this.map.setView([lat, lng], 13);
        L.marker([lat, lng], { icon: this.redIcon })
          .addTo(this.map).bindPopup('Jesteś tutaj').openPopup();
      },
      (error) => alert('Nie udało się pobrać lokalizacji: ' + error.message)
    );
  }
}
