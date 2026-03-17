import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportsService } from '../services/reports';
 
@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.html',
  styleUrls: ['./reports.css']
})
export class ReportsComponent implements OnInit {
 
  reportData: any[] = [];
 
  constructor(private reportsService: ReportsService) {}
 
  ngOnInit(): void {
    this.loadReport();
  }
 
  loadReport() {
    this.reportsService.getDoctorWisePatientReport()
      .subscribe(data => {
        this.reportData = data;
      });
  }
 
}
 