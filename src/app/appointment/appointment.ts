import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';

interface Appointment {
  id?: number;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: string;
  notes?: string;
}

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './appointment.html',
  styleUrls: ['./appointment.css']
})
export class AppointmentComponent implements OnInit {
  appointments: Appointment[] = [];
  newAppointment: Appointment = { patientName: '', doctorName: '', date: '', time: '', status: '' };
  editingAppointment: Appointment | null = null;

  successMessage = '';
  errorMessage = '';

  showAddPage = false;
  showEditPage = false;

  // Replace with your API endpoint
  apiUrl = 'https://68e6426b21dd31f22cc4d13e.mockapi.io/Appointments';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.errorMessage = '';
    this.http.get<Appointment[]>(this.apiUrl).subscribe({
      next: (data) => (this.appointments = data || []),
      error: (err) => {
        console.error('Error loading appointments', err);
        this.errorMessage = 'Error loading appointments.';
      }
    });
  }

  /* Add flow */
  openAddPage(): void {
    this.showAddPage = true;
    this.showEditPage = false;
    this.newAppointment = { patientName: '', doctorName: '', date: '', time: '', status: '' };
    this.clearMessages();
  }

  cancelAdd(): void {
    this.showAddPage = false;
    this.clearMessages();
  }

  addAppointment(): void {
    this.clearMessages();
    if (!this.newAppointment.patientName || !this.newAppointment.doctorName) {
      this.errorMessage = 'Patient and Doctor are required.';
      return;
    }

    this.http.post(this.apiUrl, this.newAppointment).subscribe({
      next: () => {
        this.showSuccess('Appointment added successfully!');
        this.showAddPage = false;
        this.loadAppointments();
      },
      error: (err) => {
        console.error('Add appointment error', err);
        this.errorMessage = 'Error adding appointment.';
      }
    });
  }

  /* Edit flow */
  openEditPage(app: Appointment): void {
    this.editingAppointment = { ...app };
    this.showEditPage = true;
    this.showAddPage = false;
    this.clearMessages();
  }

  cancelEdit(): void {
    this.editingAppointment = null;
    this.showEditPage = false;
    this.clearMessages();
  }

  updateAppointment(): void {
    if (!this.editingAppointment || this.editingAppointment.id === undefined) return;
    if (!this.editingAppointment.patientName || !this.editingAppointment.doctorName) {
      this.errorMessage = 'Patient and Doctor are required.';
      return;
    }

    this.http.put(`${this.apiUrl}/${this.editingAppointment.id}`, this.editingAppointment).subscribe({
      next: () => {
        this.showSuccess('Appointment updated successfully!');
        this.editingAppointment = null;
        this.showEditPage = false;
        this.loadAppointments();
      },
      error: (err) => {
        console.error('Update appointment error', err);
        this.errorMessage = 'Error updating appointment.';
      }
    });
  }

  deleteAppointment(id?: number): void {
    if (id === undefined) return;
    if (!confirm('Are you sure you want to delete this appointment?')) return;

    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.showSuccess('Appointment deleted successfully!');
        this.loadAppointments();
      },
      error: (err) => {
        console.error('Delete appointment error', err);
        this.errorMessage = 'Error deleting appointment.';
      }
    });
  }

  /* Helpers */
  private showSuccess(msg: string): void {
    this.successMessage = msg;
    this.errorMessage = '';
    setTimeout(() => (this.successMessage = ''), 3000);
  }

  private clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }
}
