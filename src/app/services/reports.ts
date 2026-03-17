import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { DOCTORS } from '../mock-data/doctors.mock';
import { APPOINTMENTS } from '../mock-data/appointments.mock';
 
@Injectable({
  providedIn: 'root'
})
export class ReportsService {
 
  getDoctorWisePatientReport() {
 
    const report = DOCTORS.map(doctor => {
 
      const patientCount = APPOINTMENTS.filter(
        appt => appt.doctorId === doctor.id
      ).length;
 
      return {
        doctorName: doctor.name,
        specialization: doctor.specialization,
        totalPatients: patientCount
      };
 
    });
 
    return of(report); // Observable laga return
  }
}
 