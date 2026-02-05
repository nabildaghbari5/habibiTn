import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { ProviderLayoutComponent } from './layouts/provider-layout/provider-layout.component';
import { authGuard } from './core/guards/auth-guard.service';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', loadChildren: () => import('./pages/public/public.module').then(m => m.PublicModule) },
      { path: 'admin', loadChildren: () => import('./pages/admin/admin.module').then(m => m.AdminModule) }
    ]
  },

  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./auth/auth.module').then(m => m.AuthModule)
      }
    ]
  },
  {
    path: 'prestataire',
    canActivate: [authGuard],
    data: { roles: ['PRESTATAIRE'] },
    component: ProviderLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('./pages/prestataire/prestataire.module')
          .then(m => m.PrestataireModule)
      }
    ]
  }

]

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'top', // 👈 ceci fait remonter la page en haut
      anchorScrolling: 'enabled'        // (optionnel) si tu utilises des ancres #id  
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
