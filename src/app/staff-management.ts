import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
 
@Injectable({
  providedIn: 'root'
})
export class StaffService {
 
  constructor() {}
 
  getStaff(): Observable<any[]> {
 
    const staff = [
      {
        id: 1,
        name: 'Anitha',
        role: 'Nurse',
        department: 'ICU'
      },
      {
        id: 2,
        name: 'Ramesh',
        role: 'Receptionist',
        department: 'Front Desk'
      },
      {
        id: 3,
        name: 'Suresh',
        role: 'Lab Technician',
        department: 'Laboratory'
      },
      {
        id: 4,
        name: 'Priya',
        role: 'Pharmacist',
        department: 'Pharmacy'
      }
    ];
 
    return of(staff);
 
  }
 
}
 