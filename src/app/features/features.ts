import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
 
@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './features.html',
  styleUrls: ['./features.css']
})
export class FeaturesComponent {
 
  modules = [
    { name: 'Manage Patients', icon: '🧑', route: '/patient', color: '#ff9800' },
    { name: 'Manage Doctors', icon: '👨‍⚕️', route: '/doctor', color: '#4caf50' },
    { name: 'Appointments', icon: '📅', route: '/appointment', color: '#2196f3' },
    { name: 'Billing', icon: '💰', route: '/billing', color: '#9c27b0' },
    { name: 'Prescriptions', icon: '💊', route: '/prescriptions', color: '#f44336' },
    { name: 'Doctor Availability', icon: '⏰', route: '/doctor-availability', color: '#00bcd4' },
    { name: 'Reports', icon: '📊', route: '/reports', color: '#795548' },
  ];
}
 