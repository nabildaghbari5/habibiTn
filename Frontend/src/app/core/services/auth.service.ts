import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  PrestataireRegistrationRequest, 
  ClientRegistrationRequest,
  PrestataireProfileDto,
  ClientProfileDto,
  AuthenticationRequest,
  AuthenticationResponse,
  Role
} from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly apiUrl = 'http://localhost:8080/api/auth';
  private readonly httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) { }

  /**
   * Enregistre un nouveau prestataire
   * @param request Les données d'inscription du prestataire
   * @returns Observable contenant le profil du prestataire créé
   */
  registerPrestataire(request: PrestataireRegistrationRequest): Observable<PrestataireProfileDto> {
    return this.http.post<PrestataireProfileDto>(
      `${this.apiUrl}/register/prestataire`,
      request,
      this.httpOptions
    );
  }

  /**
   * Enregistre un nouveau client (futur marié)
   * @param request Les données d'inscription du client
   * @returns Observable contenant le profil du client créé
   */
  registerClient(request: ClientRegistrationRequest): Observable<ClientProfileDto> {
    return this.http.post<ClientProfileDto>(
      `${this.apiUrl}/register/client`,
      request,
      this.httpOptions
    );
  }

  /**
   * Authentifie un utilisateur (client ou prestataire)
   * @param request Les données d'authentification
   * @returns Observable contenant la réponse d'authentification avec les tokens
   */
  authenticate(request: AuthenticationRequest): Observable<AuthenticationResponse> {
    return this.http.post<AuthenticationResponse>(
      `${this.apiUrl}/authenticate`,
      request,
      {
        ...this.httpOptions,
        withCredentials: true // Important pour recevoir les cookies (refresh token)
      }
    );
  }
} 
