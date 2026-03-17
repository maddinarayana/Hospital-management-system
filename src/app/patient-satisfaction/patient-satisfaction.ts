import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientSatisfactionService } from '../patient-satisfaction';
 
@Component({
  selector: 'app-patient-satisfaction',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient-satisfaction.html',
  styleUrls: ['./patient-satisfaction.css']
})
export class PatientSatisfactionComponent {
 
  constructor(private service: PatientSatisfactionService) {}
 
  survey = {
    patientName: '',
    rating: 5,
    recommend: 'Yes',
    comments: ''
  };
 
  showToast = false;
 
  submitSurvey() {
    this.service.addSurvey(this.survey);
    this.showToast = true;
 
    setTimeout(() => {
      this.showToast = false;
    }, 2000);
 
    this.survey = {
      patientName: '',
      rating: 5,
      recommend: 'Yes',
      comments: ''
    };
  }
 
  clearForm() {
    this.survey = {
      patientName: '',
      rating: 5,
      recommend: 'Yes',
      comments: ''
    };
  }
}
 