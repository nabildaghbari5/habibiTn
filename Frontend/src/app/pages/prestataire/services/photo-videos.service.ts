import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG, ApiConfig } from 'src/app/shared/service/apiConfig';
import { BaseService } from 'src/app/shared/service/base.service';

@Injectable({
  providedIn: 'root'
})
export class PhotoVideosService extends BaseService<any>{
  constructor(http: HttpClient, @Inject(API_CONFIG) config: ApiConfig) {
    super(http, config);
    this.setPath('/photos_videos'); 
  }

    /**
   * Upload de plusieurs fichiers pour le prestataire courant
   * @param files Liste de fichiers sélectionnés
   */
  uploadDocuments(files: File[]): Observable<any[]> {
    if (!files || files.length === 0) {
      throw new Error('Aucun fichier à uploader');
    }

    const formData = new FormData();
    files.forEach(file => formData.append('documents', file)); // 'documents' correspond à @RequestPart côté Spring

    const url = this.getUrl() + '/uplaod'; // correspond au endpoint Spring Boot

    return this.http.post<any[]>(url, formData);
  }

  getMyDocuments(): Observable<any[]> {
  const url = this.getUrl() + '/me';
  return this.http.get<any[]>(url);
  }

  getDocumentsByPrestataireId(id:number): Observable<any[]> {
    const url = `${this.getUrl()}/prestataire/${id}`;   
  return this.http.get<any[]>(url);
  }
}
