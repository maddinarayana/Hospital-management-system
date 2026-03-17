import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Patient, PatientService } from '../services/patient';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './patient.html',
  styleUrls: ['./patient.css']
})
export class PatientComponent implements OnInit {
  patients: Patient[] = [];
  newPatient: Patient = { name: '', age: 0, gender: '', phone: '' };
  editPatient: Patient | null = null;

  successMessage = '';
  errorMessage = '';

  showAddPage = false;
  showEditPage = false;

  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients(): void {
    this.patientService.getPatients().subscribe({
      next: (data) => (this.patients = data),
      error: () => (this.errorMessage = 'Error loading patients.')
    });
  }

  openAddPage(): void {
    this.showAddPage = true;
    this.newPatient = { name: '', age: 0, gender: '', phone: '' };
    this.errorMessage = '';
  }

  cancelAdd(): void {
    this.showAddPage = false;
    this.errorMessage = '';
  }

  addPatient(): void {
    if (!this.newPatient.name || !this.newPatient.age || !this.newPatient.gender || !this.newPatient.phone) {
      this.errorMessage = 'All fields are required.';
      return;
    }

    this.patientService.addPatient(this.newPatient).subscribe({
      next: () => {
        this.showSuccess('Patient added successfully!');
        this.showAddPage = false;
        this.loadPatients();
      },
      error: () => (this.errorMessage = 'Error adding patient.')
    });
  }

  openEditPage(patient: Patient): void {
    this.editPatient = { ...patient };
    this.showEditPage = true;
    this.errorMessage = '';
  }

  cancelEdit(): void {
    this.showEditPage = false;
    this.editPatient = null;
    this.errorMessage = '';
  }

  updatePatient(): void {
    if (!this.editPatient || this.editPatient.id === undefined) return;

    this.patientService.updatePatient(this.editPatient).subscribe({
      next: () => {
        this.showSuccess('Patient updated successfully!');
        this.showEditPage = false;
        this.editPatient = null;
        this.loadPatients();
      },
      error: () => (this.errorMessage = 'Error updating patient.')
    });
  }

  deletePatient(id?: number): void {
    if (id === undefined) return;
    if (!confirm('Are you sure you want to delete this patient?')) return;

    this.patientService.deletePatient(id).subscribe({
      next: () => {
        this.showSuccess('Patient deleted successfully!');
        this.loadPatients();
      },
      error: () => (this.errorMessage = 'Error deleting patient.')
    });
  }

  private showSuccess(msg: string): void {
    this.successMessage = msg;
    this.errorMessage = '';
    setTimeout(() => (this.successMessage = ''), 3000);
  }
}

export { PatientService };
