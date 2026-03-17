import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { DoctorService, Doctor } from '../services/doctor';

@Component({
  selector: 'app-doctor',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './doctor.html',
  styleUrls: ['./doctor.css']
})
export class DoctorComponent implements OnInit {
  doctors: Doctor[] = [];
  newDoctor: Doctor = { name: '', specialization: '', phone: '' };
  editDoctor: Doctor | null = null;

  successMessage = '';
  errorMessage = '';

  showAddPage = false;
  showEditPage = false;

  // Predefined specializations
  specializations: string[] = [
    'Cardiologist',
    'Dermatologist',
    'Orthopedic',
    'Neurologist',
    'Pediatrician',
    'General Physician',
    'Gynecologist',
    'ENT Specialist',
    'Psychiatrist',
    'Oncologist'
  ];

  constructor(private doctorService: DoctorService) {}

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors(): void {
    this.doctorService.getDoctors().subscribe({
      next: (data) => (this.doctors = data),
      error: () => (this.errorMessage = 'Error loading doctors.')
    });
  }

  /* Validation helpers */
  isInvalidPhone(phone: string | undefined): boolean {
    if (!phone) return false;
    const phoneRegex = /^[6-9][0-9]{9}$/;
    return !phoneRegex.test(phone);
  }

  allowOnlyNumbers(event: KeyboardEvent): void {
    const char = event.key;
    if (!/^[0-9]$/.test(char)) {
      event.preventDefault();
    }
  }

  /* Add doctor flow */
  openAddPage(): void {
    this.showAddPage = true;
    this.newDoctor = { name: '', specialization: '', phone: '' };
    this.errorMessage = '';
  }

  cancelAdd(): void {
    this.showAddPage = false;
    this.errorMessage = '';
  }

  addDoctor(): void {
    this.errorMessage = '';
    if (!this.newDoctor.name || !this.newDoctor.specialization || !this.newDoctor.phone) {
      this.errorMessage = 'All fields are required.';
      return;
    }
    if (this.isInvalidPhone(this.newDoctor.phone)) {
      this.errorMessage = 'Phone number must be 10 digits and start with 6–9.';
      return;
    }

    this.doctorService.addDoctor(this.newDoctor).subscribe({
      next: () => {
        this.showSuccess('Doctor added successfully!');
        this.newDoctor = { name: '', specialization: '', phone: '' };
        this.showAddPage = false;
        this.loadDoctors();
      },
      error: () => (this.errorMessage = 'Error adding doctor.')
    });
  }

  /* Edit doctor flow */
  openEditPage(doctor: Doctor): void {
    this.editDoctor = { ...doctor };
    this.showEditPage = true;
    this.errorMessage = '';
  }

  cancelEdit(): void {
    this.showEditPage = false;
    this.editDoctor = null;
    this.errorMessage = '';
  }

  updateDoctor(): void {
    this.errorMessage = '';
    if (!this.editDoctor || this.editDoctor.id === undefined) return;

    if (!this.editDoctor.name || !this.editDoctor.specialization || !this.editDoctor.phone) {
      this.errorMessage = 'All fields are required.';
      return;
    }
    if (this.isInvalidPhone(this.editDoctor.phone)) {
      this.errorMessage = 'Phone number must be 10 digits and start with 6–9.';
      return;
    }

    this.doctorService.updateDoctor(this.editDoctor).subscribe({
      next: () => {
        this.showSuccess('Doctor updated successfully!');
        this.showEditPage = false;
        this.editDoctor = null;
        this.loadDoctors();
      },
      error: () => (this.errorMessage = 'Error updating doctor.')
    });
  }

  /* Delete doctor */
  deleteDoctor(id?: number): void {
    if (id === undefined) return;
    if (!confirm('Are you sure you want to delete this doctor?')) return;

    this.doctorService.deleteDoctor(id).subscribe({
      next: () => {
        this.showSuccess('Doctor deleted successfully!');
        this.loadDoctors();
      },
      error: () => (this.errorMessage = 'Error deleting doctor.')
    });
  }

  private showSuccess(msg: string): void {
    this.successMessage = msg;
    this.errorMessage = '';
    setTimeout(() => (this.successMessage = ''), 3000);
  }
}

export { DoctorService };
