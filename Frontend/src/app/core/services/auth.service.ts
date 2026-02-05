import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import {
  PrestataireRegistrationRequest,
  ClientRegistrationRequest,
  PrestataireProfileDto,
  ClientProfileDto,
  AuthenticationRequest,
  AuthenticationResponse,
  ConnectedUser,
  Role
} from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // ==============================
  // CONFIGURATION API
  // ==============================
  private readonly apiUrl = 'http://localhost:8080/api/auth';
  private readonly httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  // ==============================
  // LOCAL STORAGE KEYS
  // ==============================
  private readonly USER_KEY = 'user';

  // ==============================
  // ACCESS TOKEN EN MÉMOIRE
  // ==============================
  private accessToken: string | null = null;

  setAccessToken(token: string): void {
    this.accessToken = token;
    console.log(token)
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  // ==============================
  // USER STATE (BehaviorSubject)
  // ==============================
  private userSubject = new BehaviorSubject<ConnectedUser | null>(null);
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {
    // 🔁 Synchronisation initiale avec localStorage
    const user = this.getConnectedUser();
    if (user) {
      this.userSubject.next(user);
    }
  }

  // ==============================
  // GET USER LOCAL
  // ==============================
  getConnectedUser(): ConnectedUser | null {
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) as ConnectedUser : null;
  }

  // ==============================
  // SET USER LOCAL + SUBJECT
  // ==============================
  setConnectedUser(user: ConnectedUser): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
    this.userSubject.next(user);
  }

  // ==============================
  // LOGOUT
  // ==============================
  logout(): void {
    localStorage.removeItem(this.USER_KEY);
    this.accessToken = null;
    this.userSubject.next(null);
  }



  // ==============================
  // REGISTER PRESTATAIRE
  // ==============================
  registerPrestataire(request: PrestataireRegistrationRequest): Observable<PrestataireProfileDto> {
    return this.http.post<PrestataireProfileDto>(
      `${this.apiUrl}/register/prestataire`,
      request,
      this.httpOptions
    );
  }

  // ==============================
  // REGISTER CLIENT
  // ==============================
  registerClient(request: ClientRegistrationRequest): Observable<ClientProfileDto> {
    return this.http.post<ClientProfileDto>(
      `${this.apiUrl}/register/client`,
      request,
      this.httpOptions
    );
  }

  // ==============================
  // AUTHENTICATION (LOGIN)
  // ==============================
  authenticate(request: AuthenticationRequest): Observable<AuthenticationResponse> {
    return this.http.post<AuthenticationResponse>(
      `${this.apiUrl}/authenticate`,
      request,
      { ...this.httpOptions, withCredentials: true }
    ).pipe(
      tap(res => {
        // ✅ Stocke le token en mémoire
        if (res.token) {
          this.setAccessToken(res.token);
        }

        // ✅ Stocke les informations user pour le navbar / guards
        const user: ConnectedUser = {
          id: res.id,
          fullName: res.fullName,
          phoneNumber: res.phoneNumber,
          role: res.role
        };
        this.setConnectedUser(user);
      })
    );
  }

  // ==============================
  // REFRESH TOKEN
  // ==============================
  refreshToken(): Observable<AuthenticationResponse> {
    return this.http.post<AuthenticationResponse>(
      `${this.apiUrl}/refresh`,
      {},
      { withCredentials: true }
    ).pipe(
      tap(res => {
        // 🔁 Met à jour le token en mémoire
        if (res.token) {
          this.setAccessToken(res.token);
        }

        // 🔁 Optionnel : Mettre à jour le user si backend renvoie les infos
        if (res.id && res.fullName) {
          const user: ConnectedUser = {
            id: res.id,
            fullName: res.fullName,
            phoneNumber: res.phoneNumber || '',
            role: res.role
          };
          this.setConnectedUser(user);
        }
      })
    );
  }

  // ==============================
  // CHECK ROLE
  // ==============================
  hasRole(role: Role): boolean {
    const user = this.getConnectedUser();
    return user ? user.role === role : false;
  }
}
