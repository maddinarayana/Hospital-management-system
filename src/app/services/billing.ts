import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Billing {
  id?: number;
  patientName: string;
  amount: number;
  date: string; // YYYY-MM-DD
  status: string; // Paid | Unpaid
  notes?: string;
}

@Injectable({
  providedIn: 'root'
})
export class BillingService {
  // Use your MockAPI endpoint
  apiUrl = 'https://68e642eb21dd31f22cc4d374.mockapi.io/Billings';

  constructor(private http: HttpClient) {}

  getBills(): Observable<Billing[]> {
    return this.http.get<Billing[]>(this.apiUrl);
  }

  addBill(bill: Billing): Observable<Billing> {
    return this.http.post<Billing>(this.apiUrl, bill);
  }

  updateBill(bill: Billing): Observable<Billing> {
    if (!bill.id) throw new Error('Billing ID is required');
    return this.http.put<Billing>(`${this.apiUrl}/${bill.id}`, bill);
  }

  deleteBill(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
