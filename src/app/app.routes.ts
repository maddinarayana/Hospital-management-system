import { Routes } from '@angular/router';
 
import { HomeComponent } from './home/home';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
 
import { DashboardComponent } from './dashboard/dashboard';
import { FeaturesComponent } from './features/features';
 
import { PatientComponent } from './patient/patient';
import { DoctorComponent } from './doctor/doctor';
import { AppointmentComponent } from './appointment/appointment';
import { BillingComponent } from './billing/billing';
import { PrescriptionComponent } from './prescription/prescription';
import { DoctorAvailabilityComponent } from './doctor-availability/doctor-availability';
import { PatientSatisfactionComponent } from './patient-satisfaction/patient-satisfaction';
import { ReportsComponent } from './reports/reports';
 
export const routes: Routes = [
 
  // AUTH / HOME
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
 
  // MAIN DASHBOARD
  { path: 'dashboard', component: DashboardComponent },
 
  // FEATURES PAGE
  { path: 'features', component: FeaturesComponent },
 
  // PATIENT SATISFACTION FORM
  { path: 'patient-satisfaction', component: PatientSatisfactionComponent },
 
  // MODULE PAGES
  { path: 'patient', component: PatientComponent },
  { path: 'doctor', component: DoctorComponent },
  { path: 'appointment', component: AppointmentComponent },
  { path: 'billing', component: BillingComponent },
  { path: 'prescriptions', component: PrescriptionComponent },
  { path: 'doctor-availability', component: DoctorAvailabilityComponent },
  { path: 'reports', component: ReportsComponent },
 
  // FALLBACK
  { path: '**', redirectTo: '' }
 
];
 