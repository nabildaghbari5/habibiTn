import { PhotoVideosService } from './../../../../prestataire/services/photo-videos.service';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MediaItem } from '../../models/mediaItem';
import { InformationEntrepriseService } from 'src/app/pages/prestataire/services/information-entreprise.service';
import { catchError, finalize, forkJoin, map, Subject, takeUntil } from 'rxjs';
import { SocialService } from 'src/app/pages/prestataire/services/social.service';
import { FaqProfileService } from 'src/app/pages/prestataire/services/faq-profile.service';
import { FaqProfileResponse } from 'src/app/pages/prestataire/components/Vitrine/model/faq-profile.models';
import { PromotionsService } from 'src/app/pages/prestataire/services/promotions.service';
import { LocalisationService } from 'src/app/pages/prestataire/services/localisation.service';

@Component({
  selector: 'app-vetrine-prestataire',
  templateUrl: './vetrine-prestataire.component.html',
  styleUrls: ['./vetrine-prestataire.component.scss']
})
export class VetrinePrestataireComponent implements OnInit, OnDestroy {
  // Slider
  currentSlide = 0;
  private destroy$ = new Subject<void>();
  informationsProfile!: any;
  socials:any; 
  photosVedios: MediaItem[] = [];
  faqProfile!:FaqProfileResponse;
  promotions:any
  localisation!: any;
  // Phone reveal
  // Rating
  rating = 3.9;
  reviewCount = 18;
  stars = [1, 2, 3, 4, 5];
  // Sticky panel visibility
  isMobileMenuOpen = false;



  // Auto-slide interval
  private sliderInterval: any;

  constructor(
    private route: ActivatedRoute,
    private photoVideosService: PhotoVideosService,
    private informationEntrepriseService: InformationEntrepriseService,
    private socialService:SocialService,
    private faqProfileService: FaqProfileService,
    private promotionsService:PromotionsService,
    private localisationService: LocalisationService
  ) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const prestataireId = Number(params.get('id'));
      if (prestataireId) {
        this.loadData(prestataireId);
      }
    });

  }

  private mapDocuments(docs: any[]): MediaItem[] {
    return docs.map(doc => ({
      id: doc.id,
      type: doc.type,
      url: this.buildMediaUrl(doc.url, doc.type),
      name: `media-${doc.id}`,
      isNew: false
    }));
  }
  private readonly MEDIA_MIME: Record<string, string> = {
    PHOTO: 'image/jpeg',
    VIDEO: 'video/mp4'
  };
  private handleError(error: unknown): void {
  console.error('Erreur lors du chargement des données', error);
  // Ici tu peux déclencher un toast ou notifier l'utilisateur
}

  private buildMediaUrl(base64: string, type: string): string {
    const mime = this.MEDIA_MIME[type];

    if (!mime) {
      throw new Error(`Unsupported media type: ${type}`);
    }

    return `data:${mime};base64,${base64}`;
  }

  loadData(prestataireId: number): void {

    forkJoin({
      media: this.photoVideosService.getDocumentsByPrestataireId(prestataireId),
      informations: this.informationEntrepriseService.getInformationByPrestataireId(prestataireId),
      socials:this.socialService.getSocialsByPrestataireId(prestataireId),
      faqProfile:this.faqProfileService.getProfile(),
      promotions:this.promotionsService.getCurrentPromotion(),
      localisation:this.localisationService.getCurrentPrestataireInfo(),
    })
      .pipe(
        map(({ media, informations , socials , faqProfile ,promotions,localisation }) => ({
          media: this.mapDocuments(media),
          informations,
          socials , 
          faqProfile,
          promotions,
          localisation
        })),
        catchError(error => {
          this.handleError(error);
          throw error;
        }),
        takeUntil(this.destroy$)
      )
      .subscribe(({ media, informations , socials , faqProfile ,promotions,localisation }) => {
        this.photosVedios = media;
        this.informationsProfile = informations;
        this.socials=socials;
        this.faqProfile=faqProfile;
        this.promotions=promotions;
        this.localisation=localisation
        console.log(this.localisation , ":::::::::::::::::::::<<<<<<<<<<<<")
      });
  }


  ngOnDestroy() {
    clearInterval(this.sliderInterval);
  }

  getStarClass(index: number): string {
    if (index < Math.floor(this.rating)) return 'star full';
    if (index < this.rating) return 'star half';
    return 'star empty';
  }


}
