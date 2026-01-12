# Provider Module Architecture Guide

## Overview
This guide explains how to structure the Provider (Prestataire) module for the Habibii Premium dashboard interface.

## Architecture Decision: Layout Location

### ✅ **Recommended: Layout in Layouts Module**

**Create a `ProviderLayoutComponent` in the `layouts` module** because:

1. **Consistency**: Follows the existing pattern (`MainLayoutComponent`, `AuthLayoutComponent`)
2. **Reusability**: Layouts are shared infrastructure, not feature-specific
3. **Separation of Concerns**: Layouts handle structure, modules handle features
4. **Maintainability**: All layouts in one place for easier management

### Structure:
```
layouts/
  ├── provider-layout/          ← NEW: Provider-specific layout
  │   ├── provider-layout.component.ts
  │   ├── provider-layout.component.html
  │   └── provider-layout.component.scss
  ├── main-layout/
  └── auth-layout/
```

## Provider Module Structure

### Recommended Folder Organization:

```
pages/prestataire/
├── components/                    ← Feature components (reusable within module)
│   ├── dashboard/                 ← Dashboard page components
│   │   ├── dashboard.component.ts
│   │   ├── dashboard.component.html
│   │   └── dashboard.component.scss
│   ├── statistics-card/          ← Reusable stat card component
│   │   ├── statistics-card.component.ts
│   │   ├── statistics-card.component.html
│   │   └── statistics-card.component.scss
│   ├── impressions-graph/        ← Graph component
│   │   └── ...
│   └── showcase-progress/         ← Progress bar component
│       └── ...
├── pages/                         ← Route-level pages (if needed)
│   └── showcase/                  ← "Ma Vitrine" page
│       └── showcase.component.ts
├── services/                      ← Module-specific services
│   └── prestataire.service.ts
├── prestataire.module.ts
└── prestataire-routing.module.ts
```

## Component Hierarchy & Relationships

### Parent-Child Component Structure:

```
ProviderLayoutComponent (Layout)
  ├── ProviderNavbarComponent (Navigation)
  │   ├── Logo
  │   ├── Navigation Tabs (Accueil, Ma Vitrine, etc.)
  │   └── Profile Icon
  └── <router-outlet>
      └── DashboardComponent (Home/Accueil page)
          ├── StatisticsCardComponent (×3: Impressions, Phone Clicks, Visit Time)
          ├── StatisticsSectionComponent
          │   ├── StatisticsCardComponent (×2)
          └── ImpressionsGraphComponent
              └── Chart/Graph visualization
```

### Component Responsibilities:

#### 1. **ProviderLayoutComponent** (Layout)
   - **Purpose**: Main container for all provider pages
   - **Contains**: Navigation bar + router outlet
   - **Location**: `layouts/provider-layout/`
   - **Children**: ProviderNavbarComponent, router outlet content

#### 2. **ProviderNavbarComponent** (Navigation)
   - **Purpose**: Provider-specific navigation with logo, tabs, profile
   - **Location**: `layouts/provider-layout/components/provider-navbar/` OR `shared/components/provider-navbar/`
   - **Contains**: 
     - Logo with "Premium" badge
     - Navigation tabs (Accueil, Ma Vitrine)
     - Customer service info
     - Profile icon
     - Progress bar (Complétez votre vitrine)

#### 3. **DashboardComponent** (Home Page)
   - **Purpose**: Main dashboard page showing statistics
   - **Location**: `pages/prestataire/components/dashboard/`
   - **Children**: 
     - StatisticsCardComponent (3 instances)
     - StatisticsSectionComponent
     - ImpressionsGraphComponent

#### 4. **StatisticsCardComponent** (Reusable)
   - **Purpose**: Display a single statistic (Impressions, Phone Clicks, Visit Time)
   - **Location**: `pages/prestataire/components/statistics-card/`
   - **Props**: `icon`, `value`, `label`, `subLabel`
   - **Usage**: Used multiple times with different data

#### 5. **ImpressionsGraphComponent** (Feature)
   - **Purpose**: Display impressions graph/chart
   - **Location**: `pages/prestataire/components/impressions-graph/`
   - **Dependencies**: Chart library (Chart.js, ng2-charts, etc.)

## Implementation Steps

### Step 1: Create Provider Layout

1. **Create ProviderLayoutComponent** in `layouts/provider-layout/`
2. **Create ProviderNavbarComponent** as a child component
3. **Update layouts.module.ts** to include new components

### Step 2: Create Provider Module Components

1. **DashboardComponent** - Main dashboard page
2. **StatisticsCardComponent** - Reusable stat card
3. **ImpressionsGraphComponent** - Graph visualization
4. **ShowcaseComponent** - "Ma Vitrine" page (for future)

### Step 3: Setup Routing

1. **Update app-routing.module.ts** to include provider routes
2. **Update prestataire-routing.module.ts** with child routes
3. **Add route guards** for authentication/authorization

### Step 4: Component Communication

- **Parent → Child**: Use `@Input()` properties
- **Child → Parent**: Use `@Output()` events
- **Sibling Components**: Use shared services
- **Data Fetching**: Use services injected in components

## Routing Structure

```typescript
// app-routing.module.ts
{
  path: 'prestataire',
  component: ProviderLayoutComponent,
  canActivate: [AuthGuard, RoleGuard], // Protect with guards
  children: [
    {
      path: '',
      loadChildren: () => import('./pages/prestataire/prestataire.module')
        .then(m => m.PrestataireModule)
    }
  ]
}

// prestataire-routing.module.ts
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
```

## Data Flow Example

```
Service (prestataire.service.ts)
  ↓ (HTTP calls)
DashboardComponent
  ↓ (@Input properties)
StatisticsCardComponent (×3)
  ↓ (Event emitters)
DashboardComponent
  ↓ (Service calls)
Backend API
```

## Best Practices

1. **Component Reusability**: Create small, focused components (StatisticsCardComponent)
2. **Smart vs Dumb Components**: 
   - Smart: DashboardComponent (fetches data, manages state)
   - Dumb: StatisticsCardComponent (displays data via @Input)
3. **Service Layer**: All HTTP calls in services, not components
4. **Lazy Loading**: Provider module should be lazy-loaded
5. **Guards**: Protect routes with AuthGuard and RoleGuard
6. **Module Organization**: Keep components organized by feature/functionality

## Component Communication Patterns

### Input/Output Pattern:
```typescript
// Parent Component
<app-statistics-card 
  [value]="impressions"
  [label]="'Impressions sur votre vitrine'"
  [icon]="'eye'">
</app-statistics-card>

// Child Component
@Input() value: number;
@Input() label: string;
@Input() icon: string;
```

### Service Pattern (for shared state):
```typescript
// Service
@Injectable({ providedIn: 'root' })
export class PrestataireService {
  private statistics$ = new BehaviorSubject<Statistics>(null);
  
  getStatistics(): Observable<Statistics> {
    return this.statistics$.asObservable();
  }
}

// Components inject and subscribe
constructor(private prestataireService: PrestataireService) {}
```

## Summary

- **Layout**: Create `ProviderLayoutComponent` in `layouts/` module
- **Components**: Organize in `pages/prestataire/components/` by feature
- **Navigation**: Create `ProviderNavbarComponent` as part of layout
- **Routing**: Use lazy loading with child routes
- **Communication**: Use @Input/@Output for parent-child, services for shared state
- **Structure**: Follow smart/dumb component pattern for maintainability

