import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Role } from '../models/user.model';

export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  const user = authService.getConnectedUser();
  const expectedRoles: Role[] = route.data?.['roles'];

  // 🔐 Non connecté → redirection selon rôle attendu
  if (!user) {

    if (expectedRoles?.includes(Role.PRESTATAIRE)) {
      return router.createUrlTree(
        ['/auth/login-prestataire'],
        { queryParams: { returnUrl: state.url } }
      );
    }

    if (expectedRoles?.includes(Role.CLIENT)) {
      return router.createUrlTree(
        ['/auth/login-future-marie'],
        { queryParams: { returnUrl: state.url } }
      );
    }

    return router.createUrlTree(['/auth/login']);
  }

  // 🔐 Vérification du rôle
  if (expectedRoles && !expectedRoles.includes(user.role)) {
    return router.createUrlTree(['/']);
  }

  return true;
};
