import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

export interface Appointment {
  id?: number;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private apiUrl = 'https://68e6426b21dd31f22cc4d13e.mockapi.io/Appointments';

  constructor(private http: HttpClient) {}

  // GET Appointments
  getAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(this.apiUrl);
  }

  // POST Appointment
  addAppointment(data: Appointment) {
    return this.http.post(this.apiUrl, data);
  }

  // PUT Appointment
  updateAppointment(id: number, data: Appointment) {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  // DELETE Appointment
  deleteAppointment(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
