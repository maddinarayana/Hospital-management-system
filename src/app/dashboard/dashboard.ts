import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { PatientService } from '../services/patient';
import { DoctorService } from '../services/doctor';
import { AppointmentService } from '../services/appointment';
import { PatientSatisfactionService } from '../patient-satisfaction';
import { FormsModule } from '@angular/forms';
import { Subject, interval } from 'rxjs';
import { takeUntil, startWith } from 'rxjs/operators';
 
interface DashboardCard {
  title: string;
  icon: string;
  description: string;
  route: string;
}
 
interface StatCard {
  title: string;
  value: number | string;
  icon: string;
  color: string;
  subtext: string;
  route?: string;
}
 
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
 
  stats: StatCard[] = [];
  avgRating: number = 0;
 
  cards: DashboardCard[] = [
    {
      title: 'Manage Patients',
      icon: '👨',
      description: 'View and update patient records',
      route: '/patient'
    },
    {
      title: 'Manage Doctors',
      icon: '🩺',
      description: 'View and update doctor information',
      route: '/doctor'
    },
    {
      title: 'Manage Appointments',
      icon: '📅',
      description: 'Schedule or view appointments',
      route: '/appointment'
    },
    {
      title: 'Manage Billing',
      icon: '💰',
      description: 'Generate and track bills',
      route: '/billing'
    },
    {
      title: 'Prescriptions',
      icon: '💊',
      description: 'Manage patient prescriptions',
      route: '/prescriptions'
    },
    {
      title: 'Doctor Availability',
      icon: '⏱️',
      description: 'View doctor schedules',
      route: '/doctor-availability'
    },
 
    /* NEW REPORTS CARD */
    {
      title: 'Reports',
      icon: '📑',
      description: 'View doctor wise patient reports and statistics',
      route: '/reports'
    }
  ];
 
  private destroy$ = new Subject<void>();
 
  constructor(
    private patientService: PatientService,
    private doctorService: DoctorService,
    private appointmentService: AppointmentService,
    private satisfactionService: PatientSatisfactionService,
    private router: Router
  ) {}
 
  ngOnInit(): void {
    this.loadStatistics();
 
    interval(30000)
      .pipe(startWith(0), takeUntil(this.destroy$))
      .subscribe(() => this.loadStatistics());
 
    this.satisfactionService.avgRating$
      .pipe(takeUntil(this.destroy$))
      .subscribe(avg => {
        this.avgRating = avg;
        this.updateStat(
          'Patient Satisfaction',
          avg,
          '⭐',
          '#1abc9c',
          'Average based on all surveys',
          '/patient-satisfaction'
        );
      });
  }
 
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
 
  loadStatistics(): void {
    this.patientService.getPatients().subscribe(p =>
      this.updateStat('Total Patients', p.length, '👥', '#3498db', 'Active patients')
    );
 
    this.doctorService.getDoctors().subscribe(d =>
      this.updateStat('Total Doctors', d.length, '🩺', '#2ecc71', 'Registered doctors')
    );
 
    this.appointmentService.getAppointments().subscribe(a =>
      this.updateStat('Total Appointments', a.length, '📅', '#f39c12', 'Scheduled appointments')
    );
  }
 
  private updateStat(
    title: string,
    value: number | string,
    icon: string,
    color: string,
    subtext: string,
    route?: string
  ): void {
    const existing = this.stats.find(s => s.title === title);
 
    if (existing) {
      existing.value = value;
      existing.subtext = subtext;
      existing.route = route;
    } else {
      this.stats.push({ title, value, icon, color, subtext, route });
    }
  }
 
  navigateToComponent(route?: string): void {
    if (route) {
      this.router.navigate([route]);
    }
  }
}
 