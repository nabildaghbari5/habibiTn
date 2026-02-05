import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ConnectedUser, UserDto } from '../../models/user.model';
import { AuthService } from '../auth.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private readonly apiUrl = 'http://localhost:8080/api/users';

  // Nouveau BehaviorSubject pour stocker le UserDto complet
  private userDtoSubject = new BehaviorSubject<UserDto | null>(null);
  userDto$ = this.userDtoSubject.asObservable();

  constructor(private http: HttpClient) { }

  /**
   * Récupère le user complet depuis backend (/me)
   * Met à jour le BehaviorSubject userDtoSubject
   */
  getCurrentUserFromBackend(): Observable<UserDto> {
    return this.http.get<UserDto>(`${this.apiUrl}/me`, { withCredentials: true })
      .pipe(
        tap(userDto => {
          console.log("user dTo connecte ", userDto)
          this.userDtoSubject.next(userDto); // mise à jour réactive pour tous les composants abonnés
        })
      );
  }

  /**
   * Optionnel : permet de setter manuellement le userDto si besoin
   */
  setUserDto(userDto: UserDto) {
    this.userDtoSubject.next(userDto);
  }
}
