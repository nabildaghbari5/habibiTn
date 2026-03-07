import { Component, ElementRef, Input, OnChanges, OnDestroy, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { MediaItem } from '../../models/mediaItem';

@Component({
  selector: 'app-vitrine-slider',
  templateUrl: './vitrine-slider.component.html',
  styleUrls: ['./vitrine-slider.component.scss']
})
export class VitrineSliderComponent implements OnChanges, OnDestroy {

  @Input() photosVedios: MediaItem[] = [];
  @ViewChild('cardVideo') cardVideo!: ElementRef<HTMLVideoElement>;
  @ViewChild('videoPlayer') videoPlayer!: ElementRef<HTMLVideoElement>;
  videoItem: MediaItem | null = null;
  visiblePhotos: MediaItem[] = [];
  extraPhotos: MediaItem[] = [];
  extraCount = 0;
  lightboxOpen = false;
  lightboxIndex = 0;
  videoModalOpen = false;

  private readonly MAX_VISIBLE_PHOTOS = 3;

  // ✅ Se déclenche à chaque fois que photosVedios change (y compris après l'appel API)
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['photosVedios'] && this.photosVedios?.length) {
      this.processMedia();
    }
  }

  ngOnDestroy(): void { }

  private processMedia(): void {
    this.videoItem = this.photosVedios.find(m => m.type === 'VIDEO') ?? null;
    const photos = this.photosVedios.filter(m => m.type === 'PHOTO');
    this.visiblePhotos = photos.slice(0, this.MAX_VISIBLE_PHOTOS);
    this.extraPhotos = photos.slice(this.MAX_VISIBLE_PHOTOS);
    this.extraCount = this.extraPhotos.length;
  }

  openVideoModal(): void {
  // ✅ Mettre en pause la vidéo muette de la card
  if (this.cardVideo?.nativeElement) {
    this.cardVideo.nativeElement.pause();
  }

  this.videoModalOpen = true;

  // ✅ Lancer le modal avec son
  setTimeout(() => {
    if (this.videoPlayer?.nativeElement) {
      const video = this.videoPlayer.nativeElement;
      video.currentTime = 0;
      video.muted = false;
      video.play().catch(err => console.warn('Autoplay bloqué:', err));
    }
  }, 100);
}

closeVideoModal(): void {
  this.videoModalOpen = false;

  // ✅ Reprendre la vidéo muette dans la card
  setTimeout(() => {
    if (this.cardVideo?.nativeElement) {
      this.cardVideo.nativeElement.play();
    }
  }, 100);
}

  // ✅ L'URL est déjà construite dans le parent (decodeBase64), on la retourne directement
  getImageSrc(item: MediaItem): string {
    return item.url;
  }

  getVideoSrc(item: MediaItem): string {
    return item.url;
  }

  openLightbox(startIndex = 0): void { this.lightboxIndex = startIndex; this.lightboxOpen = true; }
  closeLightbox(): void { this.lightboxOpen = false; }
  prevPhoto(): void { this.lightboxIndex = (this.lightboxIndex - 1 + this.allPhotos.length) % this.allPhotos.length; }
  nextPhoto(): void { this.lightboxIndex = (this.lightboxIndex + 1) % this.allPhotos.length; }
  get allPhotos(): MediaItem[] { return [...this.visiblePhotos, ...this.extraPhotos]; }
}