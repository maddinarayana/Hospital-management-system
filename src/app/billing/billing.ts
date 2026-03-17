import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { BillingService, Billing } from '../services/billing';

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './billing.html',
  styleUrls: ['./billing.css']
})
export class BillingComponent implements OnInit {
  billings: Billing[] = [];

  newBill: Billing = {
    patientName: '',
    amount: 0,
    date: new Date().toISOString().slice(0, 10),
    status: '',
    notes: ''
  };

  editBill: Billing | null = null;

  successMessage = '';
  errorMessage = '';

  showAddPage = false;
  showEditPage = false;

  today = new Date().toISOString().slice(0, 10);

  // Optional debug fallback for local testing (uncomment if needed)
  private debugFallback: Billing[] = [
    { id: 1, patientName: 'John Doe', amount: 1200, date: this.today, status: 'Paid', notes: 'Test' }
  ];

  constructor(private billingService: BillingService) {}

  ngOnInit(): void {
    this.loadBills();
  }

  loadBills(): void {
    this.errorMessage = '';
    this.billingService.getBills().subscribe({
      next: (data) => {
        console.log('Billing API raw response:', data);
        this.billings = (data || []).map(d => ({
          id: (d as any).id,
          patientName: (d as any).patientName ?? (d as any).patient ?? '',
          amount: Number((d as any).amount ?? 0),
          date: (d as any).date ?? '',
          status: (d as any).status ?? (d as any).paymentStatus ?? '',
          notes: (d as any).notes ?? ''
        }));

        if (!this.billings.length) {
          console.warn('Billing API returned empty array.');
          // For local debugging uncomment next line:
          // this.billings = this.debugFallback;
        }
      },
      error: (err) => {
        console.error('Error loading bills', err);
        this.errorMessage = 'Error loading billing records.';
        // Optional fallback for local debugging:
        // this.billings = this.debugFallback;
      }
    });
  }

  /* Helpers */
  isInvalidAmount(amount: number | undefined): boolean {
    if (amount === undefined || amount === null) return false;
    return !(amount > 0);
  }

  allowOnlyNumbers(event: KeyboardEvent): void {
    const char = event.key;
    if (!/^[0-9]$/.test(char) && char !== 'Backspace' && char !== 'Delete' && char !== 'ArrowLeft' && char !== 'ArrowRight') {
      event.preventDefault();
    }
  }

  /* Add flow */
  openAddPage(): void {
    this.showAddPage = true;
    this.showEditPage = false;
    this.newBill = {
      patientName: '',
      amount: 0,
      date: new Date().toISOString().slice(0, 10),
      status: '',
      notes: ''
    };
    this.clearMessages();
  }

  cancelAdd(): void {
    this.showAddPage = false;
    this.clearMessages();
  }

  addBill(): void {
    this.clearMessages();
    if (!this.newBill.patientName || !this.newBill.status) {
      this.errorMessage = 'Patient name and status are required.';
      return;
    }
    if (this.isInvalidAmount(this.newBill.amount)) {
      this.errorMessage = 'Amount must be greater than 0.';
      return;
    }
    if (!this.newBill.date) {
      this.errorMessage = 'Date is required.';
      return;
    }

    this.newBill.amount = Number(this.newBill.amount);

    this.billingService.addBill(this.newBill).subscribe({
      next: () => {
        this.showSuccess('Bill added successfully!');
        this.showAddPage = false;
        this.loadBills();
      },
      error: (err) => {
        console.error('Add bill error', err);
        this.errorMessage = 'Error adding bill.';
      }
    });
  }

  /* Edit flow (full-page edit form) */
  openEditPage(bill: Billing): void {
    this.editBill = { ...bill };
    this.showEditPage = true;
    this.showAddPage = false;
    this.clearMessages();
  }

  cancelEdit(): void {
    this.editBill = null;
    this.showEditPage = false;
    this.clearMessages();
  }

  updateBill(): void {
    if (!this.editBill) return;

    if (!this.editBill.patientName || !this.editBill.status) {
      this.errorMessage = 'Patient name and status are required.';
      return;
    }
    if (this.isInvalidAmount(this.editBill.amount)) {
      this.errorMessage = 'Amount must be greater than 0.';
      return;
    }
    if (!this.editBill.date) {
      this.errorMessage = 'Date is required.';
      return;
    }

    this.editBill.amount = Number(this.editBill.amount);

    this.billingService.updateBill(this.editBill).subscribe({
      next: () => {
        this.showSuccess('Bill updated successfully!');
        this.editBill = null;
        this.showEditPage = false;
        this.loadBills();
      },
      error: (err) => {
        console.error('Update bill error', err);
        this.errorMessage = 'Error updating bill.';
      }
    });
  }

  deleteBill(id?: number): void {
    if (id === undefined) return;
    if (!confirm('Are you sure you want to delete this bill?')) return;

    this.billingService.deleteBill(id).subscribe({
      next: () => {
        this.showSuccess('Bill deleted!');
        this.loadBills();
      },
      error: (err) => {
        console.error('Delete bill error', err);
        this.errorMessage = 'Error deleting bill.';
      }
    });
  }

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
