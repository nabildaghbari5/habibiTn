# Structure de la Section "Vitrine"

## Vue d'ensemble

La section "Vitrine" est une interface de gestion de profil pour les prestataires de services. Elle permet de configurer et personnaliser la vitrine publique visible par les couples.

## Architecture générale

```
┌─────────────────────────────────────────────────────────────┐
│                    Barre de Navigation Supérieure          │
│  [Accueil] [Ma Vitrine]              [Barre de progression] │
└─────────────────────────────────────────────────────────────┘
┌──────────┬──────────────────────────────────────────────────┐
│          │                                                   │
│  Menu    │            Zone de Contenu Principal             │
│  Latéral │            (Dynamique selon la section)          │
│          │                                                   │
│  - Info  │                                                   │
│  - FAQ   │                                                   │
│  - Local │                                                   │
│  - Photos│                                                   │
│  - Réseaux│                                                  │
│  - Promos│                                                   │
│          │                                                   │
└──────────┴──────────────────────────────────────────────────┘
```

## Composants principaux

### 1. Barre de Navigation Supérieure
- **Position** : En haut de la page
- **Éléments** :
  - Lien "Accueil" (icône maison)
  - Lien "Ma Vitrine" (icône checklist) - actif
  - Barre de progression "Complétez votre vitrine" avec pourcentage (30%)

### 2. Menu Latéral (Sidebar)
- **Position** : Côté gauche
- **Structure** :
  - **Carte d'en-tête** : Nom de l'entreprise (ex: "BEAUTY CENTER") avec gradient rouge
  - **Bouton** : "Voir ma Vitrine" (bordure rouge)
  - **Liste de navigation** :
    1. **Informations entreprise** (icône document)
    2. **Questions fréquentes** (icône point d'interrogation)
    3. **Localisation et adresse** (icône épingle de carte)
    4. **Photos & Vidéos** (icône cadre photo)
    5. **Réseaux Sociaux** (icône engrenage/réseau)
    6. **Promotions** (icône pourcentage)

### 3. Zone de Contenu Principal

#### 3.1 Section "Informations entreprise"

**Structure** :
- **Titre** : "Informations entreprise" (grand, gras)
- **Boîte d'information** :
  - Icône document
  - Titre : "Ajoutez les informations générales sur votre entreprise"
  - Description : "Cette section réunit toutes vos informations. Vous pouvez les modifier à tout moment. N'oubliez pas de les tenir à jour."
- **Sous-section "Vos Coordonnées"** :
  - Champs de formulaire :
    - Personne à contacter * (obligatoire)
    - Numéro de téléphone 1 * (obligatoire)
    - Site Internet
    - Adresse e-mail
- **Sous-section "Décrivez votre entreprise"** :
  - Éditeur de texte riche (barre d'outils avec B, I, etc.)
  - Zone de texte large pour la description
- **Bouton d'action** : "Enregistrer" (gradient rouge, bas droite)

#### 3.2 Section "Questions fréquentes"

**Structure** :
- **Titre** : "Questions fréquentes" (grand, gras)
- **Boîte d'information** :
  - Icône point d'interrogation
  - Description : "Vous pouvez répondre aux questions fréquentes concernant votre secteur. Ces informations apparaîtront sur votre Vitrine. Vos réponses permettent aux couples de mieux connaître vos services."
- **Question 1** : "A partir de quel prix puis-je profiter de vos services ?"
  - Champ : Prix minimum en DT
  - Champ : Prix maximum en DT
- **Question 2** : "Quels services proposez-vous ?"
  - Grille de cases à cocher :
    - Coiffure
    - Maquillage
    - Esthétique
    - Pedicure
    - Soins
    - Manicure
- **Question 3** : "Combien de temps à l'avance dois-je vous contacter ?"
  - Zone de texte (textarea)
- **Bouton d'action** : "Enregistrer" (gradient rouge, bas droite)

#### 3.3 Section "Localisation et adresse"
- **À définir** : Formulaire d'adresse avec carte interactive

#### 3.4 Section "Photos & Vidéos"
- **À définir** : Upload et gestion de médias

#### 3.5 Section "Réseaux Sociaux"
- **À définir** : Liens vers les réseaux sociaux

#### 3.6 Section "Promotions"
- **À définir** : Gestion des offres promotionnelles

## États et interactions

### Navigation
- **Clic sur un élément du menu latéral** : Charge dynamiquement le contenu correspondant
- **Section active** : Mise en surbrillance dans le menu latéral (fond gris foncé)
- **Barre de progression** : Mise à jour en fonction de la complétude des informations

### Formulaire
- **Champs obligatoires** : Marqués avec un astérisque (*)
- **Validation** : À implémenter pour chaque champ
- **Sauvegarde** : Bouton "Enregistrer" en bas à droite de chaque section

## Styles et design

### Couleurs
- **Principal** : Rouge (#EA475F) avec gradient vers rouge foncé (#6E0515)
- **Fond** : Blanc (#FFFFFF)
- **Texte** : Gris foncé (#333333)
- **Boîtes d'information** : Gris clair (#F5F5F5)

### Typographie
- **Titres de section** : Grand, gras, gris foncé
- **Texte normal** : Taille standard, gris foncé
- **Labels de formulaire** : Taille moyenne, gris foncé

### Composants UI
- **Boutons** : Gradient rouge, texte blanc, capitalisé
- **Champs de formulaire** : Fond blanc, bordure subtile, ombre légère
- **Cases à cocher** : Style personnalisé avec coche rouge
- **Barre de progression** : Gradient rouge, fond gris clair

## Responsive Design

- **Desktop** : Menu latéral fixe, contenu principal à droite
- **Tablette** : Menu latéral rétractable
- **Mobile** : Menu latéral en overlay/drawer

## Données et état

### Modèle de données

```typescript
interface CompanyInfo {
  contactPerson: string;
  phone1: string;
  website?: string;
  email?: string;
  description: string;
}

interface FAQ {
  priceRange: {
    min: number;
    max: number;
  };
  services: string[];
  contactAdvance: string;
}

interface ShowcaseData {
  companyInfo: CompanyInfo;
  faq: FAQ;
  location: Location;
  media: Media[];
  socialNetworks: SocialNetwork[];
  promotions: Promotion[];
}
```

### État de progression

```typescript
interface ProgressState {
  companyInfo: boolean;
  faq: boolean;
  location: boolean;
  media: boolean;
  socialNetworks: boolean;
  promotions: boolean;
}

// Calcul du pourcentage de complétion
progressPercentage = (completedSections / totalSections) * 100;
```

## Navigation dynamique

### Mécanisme
1. **Sélection d'une section** : Met à jour l'état actif
2. **Chargement du composant** : Affiche le contenu correspondant
3. **Mise à jour de la barre de progression** : Recalcule le pourcentage

### Routes suggérées
```
/prestataire/showcase
  ├── /informations-entreprise
  ├── /questions-frequentes
  ├── /localisation
  ├── /photos-videos
  ├── /reseaux-sociaux
  └── /promotions
```

## Implémentation technique

### Composants Angular
- `ShowcaseComponent` : Composant principal
- `ShowcaseSidebarComponent` : Menu latéral
- `CompanyInfoComponent` : Section informations entreprise
- `FAQComponent` : Section questions fréquentes
- `LocationComponent` : Section localisation
- `MediaComponent` : Section photos/vidéos
- `SocialNetworksComponent` : Section réseaux sociaux
- `PromotionsComponent` : Section promotions

### Services
- `ShowcaseService` : Gestion des données de la vitrine
- `ProgressService` : Calcul de la progression

### Guards
- `ShowcaseGuard` : Vérification des permissions d'accès

