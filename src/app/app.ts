import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DashboardComponent } from './dashboard/dashboard';
import { PatientComponent } from './patient/patient';
import { AppointmentComponent } from './appointment/appointment';
import { BillingComponent } from './billing/billing';
import { DoctorComponent } from './doctor/doctor';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'Hospital Management System';
  currentComponent = 'doctors';
}
 