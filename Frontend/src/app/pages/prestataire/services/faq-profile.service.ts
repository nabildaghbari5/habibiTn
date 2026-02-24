import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {
  CategoryDefinition,
  FaqProfileResponse,
  FaqProfileRequest,
  ApiError
} from '../components/Vitrine/model/faq-profile.models';
  import { environment } from 'src/environments/environment';


@Injectable({
  providedIn: 'root'
})
export class FaqProfileService {

  private readonly baseUrl = `${environment.apiUrl}/faq`;

  constructor(private http: HttpClient) {}

  // ---------------------------------------------------------------------------
  // GET /api/faq/category-definition
  // Charge le référentiel de la catégorie du prestataire connecté.
  // Utilisé au chargement du composant pour construire dynamiquement
  // les services disponibles et les questions du formulaire.
  // ---------------------------------------------------------------------------
  getCategoryDefinition(): Observable<CategoryDefinition> {
    return this.http
      .get<CategoryDefinition>(`${this.baseUrl}/category-definition`)
      .pipe(catchError(this.handleError));
  }

  // ---------------------------------------------------------------------------
  // GET /api/faq/profile
  // Charge le profil FAQ existant du prestataire connecté.
  // Utilisé pour pré-remplir le formulaire avec les données sauvegardées.
  // ---------------------------------------------------------------------------
  getProfile(): Observable<FaqProfileResponse> {
    return this.http
      .get<FaqProfileResponse>(`${this.baseUrl}/profile`)
      .pipe(catchError(this.handleError));
  }

  // ---------------------------------------------------------------------------
  // PUT /api/faq/profile
  // Sauvegarde ou met à jour le profil FAQ (upsert).
  // Le token JWT dans le header identifie le prestataire côté backend.
  // ---------------------------------------------------------------------------
  saveOrUpdate(payload: FaqProfileRequest): Observable<FaqProfileResponse> {
    return this.http
      .put<FaqProfileResponse>(`${this.baseUrl}/profile`, payload)
      .pipe(catchError(this.handleError));
  }

  // ---------------------------------------------------------------------------
  // Gestion centralisée des erreurs HTTP
  // Transforme les erreurs en objets exploitables dans le composant
  // ---------------------------------------------------------------------------
  private handleError(error: HttpErrorResponse): Observable<never> {
    const apiError: ApiError = error.error ?? {
      status: error.status,
      error: 'Erreur inconnue',
      message: 'Une erreur inattendue s\'est produite',
      timestamp: new Date().toISOString()
    };
    return throwError(() => apiError);
  }
}