import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PrestataireService {
  private apiUrl = 'http://localhost:8080/api/prestataire';
  
  constructor(private http: HttpClient) {}
  
  getStatistics(): Observable<any> {
    return this.http.get(`${this.apiUrl}/statistics`);
  }
  
  getImpressions(): Observable<any> {
    return this.http.get(`${this.apiUrl}/impressions`);
  }
}