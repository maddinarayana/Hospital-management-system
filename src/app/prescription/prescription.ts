import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Prescription, PrescriptionService, MedicationDetail } from '../services/prescription';

// Prescription Component with CommonModule for template directives
@Component({
  selector: 'app-prescription',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './prescription.html',
  styleUrls: ['./prescription.css']
})
export class PrescriptionComponent implements OnInit {
  prescriptions: Prescription[] = [];
  prescriptionForm: FormGroup;
  medicationForm: FormGroup;
  editingPrescription: Prescription | null = null;
  showForm = false;
  currentMedications: MedicationDetail[] = [];
  successMessage = '';
  errorMessage = '';
  selectedPrescriptionForView: Prescription | null = null;

  statusColors: { [key: string]: string } = {
    'Active': 'success',
    'Completed': 'info',
    'Expired': 'danger'
  };

  constructor(private prescriptionService: PrescriptionService, private fb: FormBuilder) {
    this.prescriptionForm = this.fb.group({
      patientName: ['', [Validators.required]],
      doctorName: ['', [Validators.required]],
      notes: ['', [Validators.required]]
    });

    this.medicationForm = this.fb.group({
      medicineName: ['', [Validators.required]],
      dosage: ['', [Validators.required]],
      frequency: ['', [Validators.required]],
      duration: ['', [Validators.required]],
      instructions: ['']
    });
  }

  ngOnInit(): void {
    this.loadPrescriptions();
  }

  loadPrescriptions(): void {
    this.prescriptionService.getPrescriptions().subscribe({
      next: (data) => (this.prescriptions = data),
      error: () => (this.errorMessage = 'Error loading prescriptions.')
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  addMedication(): void {
    if (this.medicationForm.valid) {
      this.currentMedications.push(this.medicationForm.value);
      this.medicationForm.reset();
    }
  }

  removeMedication(index: number): void {
    this.currentMedications.splice(index, 1);
  }

  onSubmit(): void {
    if (this.prescriptionForm.valid && this.currentMedications.length > 0) {
      const newPrescription: Prescription = {
        patientId: Math.floor(Math.random() * 10) + 1,
        patientName: this.prescriptionForm.get('patientName')?.value,
        doctorId: Math.floor(Math.random() * 5) + 1,
        doctorName: this.prescriptionForm.get('doctorName')?.value,
        medications: this.currentMedications,
        notes: this.prescriptionForm.get('notes')?.value,
        issuedDate: new Date().toISOString().split('T')[0],
        expiryDate: this.getExpiryDate(),
        status: 'Active'
      };

      this.prescriptionService.addPrescription(newPrescription).subscribe({
        next: () => {
          this.successMessage = '✅ Prescription created successfully!';
          this.loadPrescriptions();
          this.resetForm();
          setTimeout(() => (this.successMessage = ''), 3000);
        },
        error: () => (this.errorMessage = '❌ Error creating prescription.')
      });
    } else {
      this.errorMessage = '❌ Please fill all fields and add at least one medication.';
    }
  }

  deletePrescription(id: number | undefined): void {
    if (id && confirm('Are you sure you want to delete this prescription?')) {
      this.prescriptionService.deletePrescription(id).subscribe({
        next: () => {
          this.successMessage = '✅ Prescription deleted successfully!';
          this.loadPrescriptions();
          setTimeout(() => (this.successMessage = ''), 3000);
        },
        error: () => (this.errorMessage = '❌ Error deleting prescription.')
      });
    }
  }

  resetForm(): void {
    this.prescriptionForm.reset();
    this.currentMedications = [];
    this.editingPrescription = null;
    this.errorMessage = '';
  }

  private getExpiryDate(): string {
    const date = new Date();
    date.setMonth(date.getMonth() + 1);
    return date.toISOString().split('T')[0];
  }

  viewPrescription(prescription: Prescription): void {
    this.selectedPrescriptionForView = prescription;
  }

  closePrescriptionView(): void {
    this.selectedPrescriptionForView = null;
  }
  consultAgain(prescription: Prescription): void {
    prescription.status = 'Active';
  }
}
