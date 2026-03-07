import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG, ApiConfig } from 'src/app/shared/service/apiConfig';
import { BaseService } from 'src/app/shared/service/base.service';

@Injectable({
  providedIn: 'root'
})
export class InformationEntrepriseService extends BaseService<any>{
  constructor(http: HttpClient, @Inject(API_CONFIG) config: ApiConfig) {
    super(http, config);
    this.setPath('/information_entreprise'); 
  }

    /**
   * Récupère l'information entreprise liée au prestataire connecté
   */
  getCurrentPrestataireInfo(): Observable<any> {
    const url = `${this.getUrl()}/me`;
    return this.http.get<any>(url);
  }

  getInformationByPrestataireId(id:number): Observable<any[]> {
    const url = `${this.getUrl()}/prestataire/${id}`;   
  return this.http.get<any[]>(url);
  }

}
