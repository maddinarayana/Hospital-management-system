import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Prescription {
  id?: number;
  patientId: number;
  patientName: string;
  doctorId: number;
  doctorName: string;
  medications: MedicationDetail[];
  notes: string;
  issuedDate: string;
  expiryDate: string;
  status: 'Active' | 'Completed' | 'Expired';
}

export interface MedicationDetail {
  medicineName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

@Injectable({
  providedIn: 'root'
})
export class PrescriptionService {
  private mockPrescriptions: Prescription[] = [
    {
      id: 1,
      patientId: 1,
      patientName: 'John Smith',
      doctorId: 1,
      doctorName: 'Dr. Emily Johnson',
      medications: [
        { medicineName: 'Amoxicillin', dosage: '500mg', frequency: 'Twice daily', duration: '7 days', instructions: 'Take with food' },
        { medicineName: 'Paracetamol', dosage: '500mg', frequency: 'As needed', duration: '7 days', instructions: 'Do not exceed 3g per day' }
      ],
      notes: 'For bacterial infection. Follow up after 7 days.',
      issuedDate: '2025-01-15',
      expiryDate: '2025-02-15',
      status: 'Active'
    },
    {
      id: 2,
      patientId: 2,
      patientName: 'Sarah Johnson',
      doctorId: 2,
      doctorName: 'Dr. Michael Chen',
      medications: [
        { medicineName: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', duration: 'Ongoing', instructions: 'Take in the morning' },
        { medicineName: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily', duration: 'Ongoing', instructions: 'Take at bedtime' }
      ],
      notes: 'For hypertension and cholesterol management.',
      issuedDate: '2025-01-10',
      expiryDate: '2025-07-10',
      status: 'Active'
    },
    {
      id: 3,
      patientId: 3,
      patientName: 'Robert Williams',
      doctorId: 1,
      doctorName: 'Dr. Emily Johnson',
      medications: [
        { medicineName: 'Metformin', dosage: '500mg', frequency: 'Twice daily', duration: 'Ongoing', instructions: 'Take with meals' }
      ],
      notes: 'For diabetes management. Monitor blood sugar levels.',
      issuedDate: '2024-12-20',
      expiryDate: '2025-01-20',
      status: 'Expired'
    }
  ];

  constructor() { }

  getPrescriptions(): Observable<Prescription[]> {
    return of(this.mockPrescriptions);
  }

  getPrescriptionById(id: number): Observable<Prescription | undefined> {
    return of(this.mockPrescriptions.find(p => p.id === id));
  }

  getPrescriptionsByPatient(patientId: number): Observable<Prescription[]> {
    return of(this.mockPrescriptions.filter(p => p.patientId === patientId));
  }

  getPrescriptionsByDoctor(doctorId: number): Observable<Prescription[]> {
    return of(this.mockPrescriptions.filter(p => p.doctorId === doctorId));
  }

  addPrescription(prescription: Prescription): Observable<Prescription> {
    const newId = (Math.max(...this.mockPrescriptions.map(p => p.id || 0)) + 1);
    const newPrescription = { ...prescription, id: newId };
    this.mockPrescriptions.push(newPrescription);
    return of(newPrescription);
  }

  updatePrescription(prescription: Prescription): Observable<Prescription> {
    const index = this.mockPrescriptions.findIndex(p => p.id === prescription.id);
    if (index !== -1) {
      this.mockPrescriptions[index] = prescription;
    }
    return of(prescription);
  }

  deletePrescription(id: number): Observable<boolean> {
    const index = this.mockPrescriptions.findIndex(p => p.id === id);
    if (index !== -1) {
      this.mockPrescriptions.splice(index, 1);
      return of(true);
    }
    return of(false);
  }
}
