import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
 
export interface Survey {
  rating: number;
  recommend: string;
  comments?: string;
}
 
@Injectable({
  providedIn: 'root'
})
export class PatientSatisfactionService {
 
  private surveys: Survey[] = [];
 
  private avgRatingSource = new BehaviorSubject<number>(0);
  avgRating$ = this.avgRatingSource.asObservable();
 
  addSurvey(survey: Survey): void {
    this.surveys.push(survey);
    this.calculateAverage();
  }
 
  private calculateAverage(): void {
    const total = this.surveys.reduce((sum, s) => sum + Number(s.rating), 0);
    const avg = total / this.surveys.length;
 
    // Example: 5 users * rating 5 => (25 / 5) = 5.0
    this.avgRatingSource.next(Number(avg.toFixed(1)));
  }
}
 