import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { NotificationService } from '../services/Notification/notification.service';

@Injectable()
export class ApiResponseInterceptor implements HttpInterceptor {

  constructor(private notification: NotificationService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(

      tap({
        next: (event) => {
          if (event instanceof HttpResponse) {

            // Optionnel : notifier uniquement POST/PUT/DELETE
            if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
              this.notification.success('Opération effectuée avec succès');
            }
          }
        },

        error: (error: HttpErrorResponse) => {

          switch (error.status) {

            case 400:
              this.notification.error('Requête invalide');
              break;

            case 401:
              this.notification.warning('Session expirée');
              break;

            case 403:
              this.notification.error('Accès refusé');
              break;

            case 404:
              this.notification.error('Ressource introuvable');
              break;

            case 500:
              this.notification.error('Erreur serveur');
              break;

            default:
              this.notification.error('Erreur inattendue');
          }
        }
      })

    );
  }
}
