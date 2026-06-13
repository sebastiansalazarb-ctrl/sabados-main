import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-flight-agency',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './flight-agency.component.html',
  styleUrls: ['./flight-agency.component.css']
})
export class FlightAgencyComponent implements OnInit {
  flight = {
    destination: '',
    origin: '',
    departure_date: '',
    return_date: '',
    passengers: 1
  };

successMessage = '';
errorMessage = '';
vuelos: any[] = [];
mostrarVuelos = false;

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    if (!localStorage.getItem('token')) {
      this.router.navigate(['/login']);
    }
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  bookFlight() {
    const token = localStorage.getItem('token');
    if (!token) return;

    this.api.saveFlight(this.flight).subscribe({
      next: (res) => {
        
        this.flight = { destination: '', origin: '', departure_date: '', return_date: '', passengers: 1 };
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Error al guardar el vuelo';
        
      }
    });
  }
  

  consultarVuelos() {
  this.api.getFlights().subscribe({
    
next: (res: any) => {
  this.vuelos = res.vuelos;
  this.mostrarVuelos = true;
},
    error: (err) => {
      this.errorMessage = 'Error al consultar vuelos';
    }
  });
}
}

