import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

interface Patient {
  id?: number;
  name: string;
  age: number;
  gender: string;
  phone: string;
}

@Component({
  selector: 'app-edit-patient',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  templateUrl: './patient-edit.html',
  styleUrls: ['./patient-edit.css']
})
export class EditPatientComponent implements OnInit {
  patientId!: string;
  patient: Patient = { name: '', age: 0, gender: '', phone: '+91 ' };
  apiUrl = 'https://68e6205321dd31f22cc44242.mockapi.io/patients';
  successMessage: string = '';

  constructor(private route: ActivatedRoute, private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.patientId = this.route.snapshot.params['id'];
    this.getPatient();
  }

  getPatient() {
    this.http.get<Patient>(`${this.apiUrl}/${this.patientId}`).subscribe({
      next: (res) => (this.patient = res),
      error: (err) => console.error(err)
    });
  }

  formatPhone(phone: string): string {
    const digits = phone.replace(/\D/g, '').slice(-10);
    return '+91 ' + digits;
  }

  validatePhone(phone: string): boolean {
    return /^\+91 \d{10}$/.test(phone);
  }

  updatePatient() {
    if (!this.patient.name || !this.patient.age) {
      return alert('⚠️ Name and Age are required!');
    }
    if (!this.validatePhone(this.patient.phone)) {
      return alert('⚠️ Enter valid phone number (+91 1234567890)');
    }

    this.http.put(`${this.apiUrl}/${this.patientId}`, this.patient).subscribe({
      next: () => {
        this.successMessage = '✅ Patient Updated Successfully!';
        setTimeout(() => this.router.navigate(['/patients']), 1500);
      },
      error: (err) => console.error(err)
    });
  }
}
