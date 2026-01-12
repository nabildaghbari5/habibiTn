# Provider Module - Example Implementation

## File Structure Example

```
Frontend/src/app/
├── layouts/
│   ├── provider-layout/
│   │   ├── provider-layout.component.ts
│   │   ├── provider-layout.component.html
│   │   ├── provider-layout.component.scss
│   │   └── components/
│   │       └── provider-navbar/
│   │           ├── provider-navbar.component.ts
│   │           ├── provider-navbar.component.html
│   │           └── provider-navbar.component.scss
│   └── layouts.module.ts
│
└── pages/
    └── prestataire/
        ├── components/
        │   ├── dashboard/
        │   │   ├── dashboard.component.ts
        │   │   ├── dashboard.component.html
        │   │   └── dashboard.component.scss
        │   ├── statistics-card/
        │   │   ├── statistics-card.component.ts
        │   │   ├── statistics-card.component.html
        │   │   └── statistics-card.component.scss
        │   ├── impressions-graph/
        │   │   ├── impressions-graph.component.ts
        │   │   ├── impressions-graph.component.html
        │   │   └── impressions-graph.component.scss
        │   └── showcase/
        │       ├── showcase.component.ts
        │       ├── showcase.component.html
        │       └── showcase.component.scss
        ├── services/
        │   └── prestataire.service.ts
        ├── prestataire.module.ts
        └── prestataire-routing.module.ts
```

## Component Code Examples

### 1. ProviderLayoutComponent

**provider-layout.component.html:**
```html
<div class="provider-layout">
  <app-provider-navbar></app-provider-navbar>
  
  <main class="provider-content">
    <router-outlet></router-outlet>
  </main>
</div>
```

**provider-layout.component.ts:**
```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-provider-layout',
  templateUrl: './provider-layout.component.html',
  styleUrls: ['./provider-layout.component.scss']
})
export class ProviderLayoutComponent {
  constructor() {}
}
```

### 2. ProviderNavbarComponent

**provider-navbar.component.html:**
```html
<nav class="provider-navbar">
  <div class="navbar-header">
    <div class="logo-section">
      <span class="logo-icon">❤️</span>
      <span class="logo-text">Habibii</span>
      <span class="premium-badge">Premium</span>
    </div>
    
    <div class="nav-tabs">
      <a routerLink="/prestataire/dashboard" 
         routerLinkActive="active"
         class="nav-tab">
        <span class="tab-icon">🏠</span>
        <span>Accueil</span>
      </a>
      <a routerLink="/prestataire/showcase" 
         routerLinkActive="active"
         class="nav-tab">
        <span class="tab-icon">✓</span>
        <span>Ma Vitrine</span>
      </a>
    </div>
    
    <div class="navbar-actions">
      <div class="customer-service">
        Service clientèle: 20 000 111
      </div>
      <div class="profile-icon">
        <span class="profile-avatar">A</span>
      </div>
    </div>
  </div>
  
  <div class="progress-section">
    <div class="progress-label">Complétez votre vitrine</div>
    <div class="progress-bar">
      <div class="progress-fill" [style.width.%]="progressPercentage">
      </div>
    </div>
    <span class="progress-text">{{ progressPercentage }}%</span>
  </div>
</nav>
```

**provider-navbar.component.ts:**
```typescript
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-provider-navbar',
  templateUrl: './provider-navbar.component.html',
  styleUrls: ['./provider-navbar.component.scss']
})
export class ProviderNavbarComponent {
  @Input() progressPercentage: number = 30; // From parent or service
}
```

### 3. DashboardComponent (Parent)

**dashboard.component.html:**
```html
<div class="dashboard-container">
  <!-- Top Statistics Cards -->
  <div class="stats-row">
    <app-statistics-card
      [icon]="'eye'"
      [value]="'36K'"
      [label]="'Impressions sur votre vitrine'"
      [subLabel]="'sur les 12 derniers mois'">
    </app-statistics-card>
    
    <app-statistics-card
      [icon]="'phone'"
      [value]="'842'"
      [label]="'Clics sur Numéro de Téléphone'"
      [subLabel]="'sur les 12 derniers mois'">
    </app-statistics-card>
    
    <app-statistics-card
      [icon]="'clock'"
      [value]="'7H 58 Min'"
      [label]="'Temps de visite sur votre vitrine'"
      [subLabel]="'sur les 12 derniers mois'">
    </app-statistics-card>
  </div>
  
  <!-- Lower Section -->
  <div class="dashboard-content">
    <!-- Left: Statistics Section -->
    <div class="statistics-section">
      <h2>Statistique</h2>
      <app-statistics-card
        [icon]="'eye'"
        [value]="'36K'"
        [label]="'Impressions sur votre vitrine'">
      </app-statistics-card>
      <app-statistics-card
        [icon]="'phone'"
        [value]="'842'"
        [label]="'Clics sur Numéro de Téléphone'">
      </app-statistics-card>
    </div>
    
    <!-- Right: Graph Section -->
    <div class="graph-section">
      <app-impressions-graph
        [data]="impressionsData">
      </app-impressions-graph>
    </div>
  </div>
</div>
```

**dashboard.component.ts:**
```typescript
import { Component, OnInit } from '@angular/core';
import { PrestataireService } from '../../services/prestataire.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  impressionsData: any;
  
  constructor(private prestataireService: PrestataireService) {}
  
  ngOnInit(): void {
    this.loadDashboardData();
  }
  
  loadDashboardData(): void {
    this.prestataireService.getStatistics().subscribe(data => {
      this.impressionsData = data.impressions;
    });
  }
}
```

### 4. StatisticsCardComponent (Child - Reusable)

**statistics-card.component.html:**
```html
<div class="statistics-card">
  <div class="card-icon" [class]="'icon-' + icon">
    <!-- Icon SVG or font icon -->
  </div>
  <div class="card-content">
    <div class="card-value">{{ value }}</div>
    <div class="card-label">{{ label }}</div>
    <div class="card-sublabel" *ngIf="subLabel">{{ subLabel }}</div>
  </div>
</div>
```

**statistics-card.component.ts:**
```typescript
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-statistics-card',
  templateUrl: './statistics-card.component.html',
  styleUrls: ['./statistics-card.component.scss']
})
export class StatisticsCardComponent {
  @Input() icon: string = '';
  @Input() value: string = '';
  @Input() label: string = '';
  @Input() subLabel?: string;
}
```

### 5. PrestataireService

**prestataire.service.ts:**
```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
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
```

### 6. Routing Configuration

**app-routing.module.ts:**
```typescript
{
  path: 'prestataire',
  component: ProviderLayoutComponent,
  canActivate: [AuthGuard, RoleGuard], // Add guards
  children: [
    {
      path: '',
      loadChildren: () => import('./pages/prestataire/prestataire.module')
        .then(m => m.PrestataireModule)
    }
  ]
}
```

**prestataire-routing.module.ts:**
```typescript
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ShowcaseComponent } from './components/showcase/showcase.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: 'showcase',
    component: ShowcaseComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrestataireRoutingModule { }
```

**prestataire.module.ts:**
```typescript
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrestataireRoutingModule } from './prestataire-routing.module';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { StatisticsCardComponent } from './components/statistics-card/statistics-card.component';
import { ImpressionsGraphComponent } from './components/impressions-graph/impressions-graph.component';
import { ShowcaseComponent } from './components/showcase/showcase.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    DashboardComponent,
    StatisticsCardComponent,
    ImpressionsGraphComponent,
    ShowcaseComponent
  ],
  imports: [
    CommonModule,
    PrestataireRoutingModule,
    HttpClientModule
  ]
})
export class PrestataireModule { }
```

## Parent-Child Communication Flow

```
ProviderLayoutComponent (Layout)
    ↓ (provides router outlet)
DashboardComponent (Page)
    ↓ (@Input properties)
StatisticsCardComponent (×3 instances)
    ↓ (displays data)
User sees statistics

DashboardComponent
    ↓ (calls service)
PrestataireService
    ↓ (HTTP request)
Backend API
    ↓ (response)
PrestataireService
    ↓ (Observable)
DashboardComponent
    ↓ (updates data)
StatisticsCardComponent (via @Input)
```

## Key Points

1. **Layout is separate**: ProviderLayoutComponent in `layouts/` module
2. **Components are feature-specific**: Dashboard, StatisticsCard, etc. in `pages/prestataire/components/`
3. **Reusable components**: StatisticsCardComponent used multiple times
4. **Service layer**: All data fetching in PrestataireService
5. **Lazy loading**: PrestataireModule loaded on demand
6. **Route protection**: Guards ensure only authenticated providers access

