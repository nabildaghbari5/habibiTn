import { Component, OnInit } from '@angular/core';
import { PrestataireService } from '../../../services/prestataire.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  impressionsData: any;
  
  constructor(private prestataireService: PrestataireService) {}
  
  ngOnInit(): void {
    //this.loadDashboardData();
  }
  
  loadDashboardData(): void {
    this.prestataireService.getStatistics().subscribe(data => {
      this.impressionsData = data.impressions;
    });
  }
}
