import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface DoctorAvailability {
  id?: number;
  doctorId: number;
  doctorName: string;
  specialization: string;
  experience: number;
  workingHours: {
    monday: string[];
    tuesday: string[];
    wednesday: string[];
    thursday: string[];
    friday: string[];
    saturday: string[];
    sunday: string[];
  };
  consultationFee: number;
  bio: string;
  qualification: string;
  availableSlots: TimeSlot[];
}

@Injectable({
  providedIn: 'root'
})
export class DoctorAvailabilityService {
  private mockDoctors: DoctorAvailability[] = [
    {
      id: 1,
      doctorId: 1,
      doctorName: 'Dr. Emily Johnson',
      specialization: 'General Practitioner',
      experience: 8,
      workingHours: {
        monday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
        tuesday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
        wednesday: ['09:00', '10:00', '11:00'],
        thursday: ['09:00', '10:00', '11:00', '14:00', '15:00'],
        friday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
        saturday: ['10:00', '11:00', '12:00'],
        sunday: []
      },
      consultationFee: 500,
      bio: 'Experienced General Practitioner with 8 years of expertise. Specialized in family medicine and preventive healthcare.',
      qualification: 'MBBS, MD (Internal Medicine)',
      availableSlots: []
    },
    {
      id: 2,
      doctorId: 2,
      doctorName: 'Dr. Michael Chen',
      specialization: 'Cardiology',
      experience: 12,
      workingHours: {
        monday: ['10:00', '11:00', '15:00', '16:00'],
        tuesday: ['10:00', '11:00', '15:00', '16:00'],
        wednesday: ['10:00', '11:00', '15:00'],
        thursday: ['10:00', '11:00', '15:00', '16:00'],
        friday: ['10:00', '11:00', '15:00', '16:00'],
        saturday: ['11:00', '12:00'],
        sunday: []
      },
      consultationFee: 800,
      bio: 'Senior Cardiologist with extensive experience in heart disease management and interventional cardiology.',
      qualification: 'MBBS, MD (Cardiology), DM (Cardiology)',
      availableSlots: []
    },
    {
      id: 3,
      doctorId: 3,
      doctorName: 'Dr. Priya Sharma',
      specialization: 'Gastroenterology',
      experience: 12,
      workingHours: {
        monday: ['10:00', '11:00'],
        tuesday: ['09:00', '10:00'],
        wednesday: ['14:00', '15:00'],
        thursday: ['09:00', '10:00'],
        friday: ['16:00', '17:00'],
        saturday: ['11:00', '12:00'],
        sunday: []
      },
      consultationFee: 700,
      bio: 'Specialist in digestive system and liver disorders.',
      qualification: 'MBBS, MD, DM (Gastroenterology)',
      availableSlots: []
    },
    {
      id: 4,
      doctorId: 4,
      doctorName: 'Dr. Ramesh Gupta',
      specialization: 'Orthopedics',
      experience: 18,
      workingHours: {
        monday: ['09:00', '10:00'],
        tuesday: ['11:00', '12:00'],
        wednesday: ['15:00', '16:00'],
        thursday: ['10:00', '11:00'],
        friday: ['09:00', '10:00'],
        saturday: ['14:00', '15:00'],
        sunday: []
      },
      consultationFee: 600,
      bio: 'Treats bone fractures, joint pain, and arthritis.',
      qualification: 'MBBS, MS (Orthopedics)',
      availableSlots: []
    },
    {
      id: 5,
      doctorId: 5,
      doctorName: 'Dr. Neha Kapoor',
      specialization: 'Dermatology',
      experience: 10,
      workingHours: {
        monday: ['09:00', '10:00'],
        tuesday: ['14:00', '15:00'],
        wednesday: ['10:00', '11:00'],
        thursday: ['16:00', '17:00'],
        friday: ['09:00', '10:00'],
        saturday: ['11:00', '12:00'],
        sunday: []
      },
      consultationFee: 500,
      bio: 'Skin specialist for acne, allergies, and cosmetic care.',
      qualification: 'MBBS, MD (Dermatology)',
      availableSlots: []
    },
    {
      id: 6,
      doctorId: 6,
      doctorName: 'Dr. Sanjay Verma',
      specialization: 'Neurology',
      experience: 20,
      workingHours: {
        monday: ['09:00', '10:00'],
        tuesday: ['11:00', '12:00'],
        wednesday: ['14:00', '15:00'],
        thursday: ['09:00', '10:00'],
        friday: ['16:00', '17:00'],
        saturday: ['10:00', '11:00'],
        sunday: []
      },
      consultationFee: 900,
      bio: 'Specialist in brain and nervous system disorders.',
      qualification: 'MBBS, MD, DM (Neurology)',
      availableSlots: []
    },
    {
      id: 7,
      doctorId: 7,
      doctorName: 'Dr. Kavita Rao',
      specialization: 'Pediatrics',
      experience: 8,
      workingHours: {
        monday: ['09:00', '10:00'],
        tuesday: ['14:00', '15:00'],
        wednesday: ['10:00', '11:00'],
        thursday: ['16:00', '17:00'],
        friday: ['09:00', '10:00'],
        saturday: ['11:00', '12:00'],
        sunday: []
      },
      consultationFee: 400,
      bio: 'Child specialist for newborns, infants, and adolescents.',
      qualification: 'MBBS, MD (Pediatrics)',
      availableSlots: []
    },
    {
      id: 8,
      doctorId: 8,
      doctorName: 'Dr. Meera Iyer',
      specialization: 'Gynecology',
      experience: 16,
      workingHours: {
        monday: ['09:00', '10:00'],
        tuesday: ['14:00', '15:00'],
        wednesday: ['10:00', '11:00'],
        thursday: ['16:00', '17:00'],
        friday: ['09:00', '10:00'],
        saturday: ['11:00', '12:00'],
        sunday: []
      },
      consultationFee: 750,
      bio: 'Specialist in women’s health, pregnancy, and fertility.',
      qualification: 'MBBS, MD (Gynecology)',
      availableSlots: []
    }
  ];

  constructor() { }

  getAvailableDoctors(): Observable<DoctorAvailability[]> {
    return of(this.mockDoctors);
  }

  getDoctorById(id: number): Observable<DoctorAvailability | undefined> {
    return of(this.mockDoctors.find(d => d.id === id));
  }

  getDoctorsBySpecialization(specialization: string): Observable<DoctorAvailability[]> {
    if (!specialization) return of(this.mockDoctors);
    return of(this.mockDoctors.filter(d => d.specialization.toLowerCase().includes(specialization.toLowerCase())));
  }

  getUniqueSpecializations(): string[] {
    return [...new Set(this.mockDoctors.map(d => d.specialization))];
  }

  bookSlot(doctorId: number, slot: string): Observable<boolean> {
    const doctor = this.mockDoctors.find(d => d.id === doctorId);
    if (doctor) {
      if (!doctor.availableSlots || doctor.availableSlots.length === 0) {
        const allSlots = Object.values(doctor.workingHours).flat();
        doctor.availableSlots = Array.from(new Set(allSlots)).map(t => ({ time: t, available: true }));
      }
      const slotIndex = doctor.availableSlots.findIndex(s => s.time === slot && s.available);
      if (slotIndex !== -1) {
        doctor.availableSlots[slotIndex].available = false;
        return of(true);
      }
    }
    return of(false);
  }
}
