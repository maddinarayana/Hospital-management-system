import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorAvailability, DoctorAvailabilityService } from '../services/doctor-availability';

@Component({
  selector: 'app-doctor-availability',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './doctor-availability.html',
  styleUrls: ['./doctor-availability.css']
})
export class DoctorAvailabilityComponent implements OnInit {
  doctors: DoctorAvailability[] = [];
  filteredDoctors: DoctorAvailability[] = [];
  specializations: string[] = [];
  selectedSpecialization = '';
  selectedDoctor: DoctorAvailability | null = null;
  selectedDay = 'monday';
  bookedSlots: string[] = [];

  daysOfWeek = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  constructor(private availabilityService: DoctorAvailabilityService) { }

  ngOnInit(): void {
    this.loadDoctors();
    this.specializations = this.availabilityService.getUniqueSpecializations();
  }

  loadDoctors(): void {
    this.availabilityService.getAvailableDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
        this.filteredDoctors = data;
      }
    });
  }

  filterBySpecialization(): void {
    if (this.selectedSpecialization === '') {
      this.filteredDoctors = this.doctors;
    } else {
      this.availabilityService.getDoctorsBySpecialization(this.selectedSpecialization).subscribe({
        next: (data) => (this.filteredDoctors = data)
      });
    }
  }

  selectDoctor(doctor: DoctorAvailability): void {
    this.selectedDoctor = doctor;
    this.selectedDay = 'monday';
  }

  getWorkingHours(): string[] {
    if (!this.selectedDoctor) return [];
    const dayKey = this.selectedDay as keyof typeof this.selectedDoctor.workingHours;
    return this.selectedDoctor.workingHours[dayKey] || [];
  }

  bookAppointment(slot: string): void {
    if (!this.selectedDoctor) return;
    const doctorId = this.selectedDoctor.id ?? this.selectedDoctor.doctorId;
    this.availabilityService.bookSlot(doctorId, slot).subscribe(success => {
      if (success) {
        this.bookedSlots.push(`${this.selectedDoctor!.doctorName} - ${this.getDayDisplay(this.selectedDay)} ${slot}`);
        alert(`✅ Appointment booked successfully with ${this.selectedDoctor!.doctorName} on ${this.getDayDisplay(this.selectedDay)} at ${slot}`);
      } else {
        alert(`⚠️ Unable to book ${slot}. It may already be taken.`);
      }
    });
  }

  getDayDisplay(day: string): string {
    return day.charAt(0).toUpperCase() + day.slice(1);
  }

  closeDetails(): void {
    this.selectedDoctor = null;
  }

  getFirstLetter(name: string): string {
    let cleanName = name.replace(/^(Dr\.?|Prof\.?|Mr\.?|Mrs\.?|Ms\.?)\s+/i, '');
    const firstWord = cleanName.split(' ')[0];
    return firstWord.charAt(0).toUpperCase();
  }

  getSpecializationClass(spec?: string): string {
    if (!spec) return '';
    return spec
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-') // replace non-alphanumeric with hyphen
      .replace(/^-+|-+$/g, '');    // trim leading/trailing hyphens
  }

  getSlotsByPeriod(): { [key: string]: string[] } {
    const slots = this.getWorkingHours();
    const periods: { [key: string]: string[] } = {
      'Morning (6AM - 12PM)': [],
      'Afternoon (12PM - 5PM)': [],
      'Evening (5PM - 9PM)': []
    };

    slots.forEach(slot => {
      const hour = parseInt(slot.split(':')[0], 10);
      if (hour >= 6 && hour < 12) {
        periods['Morning (6AM - 12PM)'].push(slot);
      } else if (hour >= 12 && hour < 17) {
        periods['Afternoon (12PM - 5PM)'].push(slot);
      } else if (hour >= 17 && hour < 21) {
        periods['Evening (5PM - 9PM)'].push(slot);
      }
    });

    return periods;
  }

  getPeriodIcon(period: string): string {
    if (period.includes('Morning')) return 'bi-sun';
    if (period.includes('Afternoon')) return 'bi-brightness-high';
    if (period.includes('Evening')) return 'bi-moon';
    return 'bi-clock';
  }

  getPeriodColor(period: string): string {
    if (period.includes('Morning')) return 'warning';
    if (period.includes('Afternoon')) return 'info';
    if (period.includes('Evening')) return 'secondary';
    return 'primary';
  }
}
