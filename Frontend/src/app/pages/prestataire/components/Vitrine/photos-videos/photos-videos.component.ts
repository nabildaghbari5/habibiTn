import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { PhotoVideosService } from '../../../services/photo-videos.service';


@Component({
  selector: 'app-photos-videos',
  templateUrl: './photos-videos.component.html',
  styleUrls: ['./photos-videos.component.scss']
})
export class PhotosVideosComponent implements OnInit {

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  uploadedFiles: any[] = [];

  maxPhotos = 10;
  maxVideos = 2;
  isDragging = false;

  constructor(private photoVideosService: PhotoVideosService) {}

  ngOnInit(): void {
    this.loadDocuments();
  }

  // ==========================
  // LOAD EXISTING MEDIA
  // ==========================

  loadDocuments(): void {
    this.photoVideosService.getMyDocuments().subscribe({
      next: (response) => {

        this.uploadedFiles = response.map(doc => ({
          id: doc.id,
          type: doc.type,
          url: this.decodeBase64(doc.url, doc.type),
          name: `media-${doc.id}`,
          isNew: false
        }));

      },
      error: (err) => {
        console.error('Erreur chargement documents', err);
      }
    });
  }

  decodeBase64(base64: string, type: 'PHOTO' | 'VIDEO'): string {
    if (type === 'PHOTO') {
      return `data:image/jpeg;base64,${base64}`;
    }
    if (type === 'VIDEO') {
      return `data:video/mp4;base64,${base64}`;
    }
    throw new Error('Type non supporté');
  }

  // ==========================
  // DRAG & DROP
  // ==========================

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;

    const files = Array.from(event.dataTransfer?.files || []) as File[];
    this.processFiles(files);
  }

  onFileSelected(event: any): void {
    const files = Array.from(event.target.files) as File[];
    this.processFiles(files);
    event.target.value = '';
  }

  // ==========================
  // FILE PROCESSING
  // ==========================

  processFiles(files: File[]): void {

    files.forEach(file => {

      const isImage = file.type.startsWith('image/');
      const isVideo = file.type.startsWith('video/');

      const photoCount = this.uploadedFiles.filter(f => f.type === 'PHOTO').length;
      const videoCount = this.uploadedFiles.filter(f => f.type === 'VIDEO').length;

      if (isImage && photoCount < this.maxPhotos) {

        const previewUrl = URL.createObjectURL(file);

        this.uploadedFiles.push({
          file,
          type: 'PHOTO',
          url: previewUrl,
          name: file.name,
          isNew: true
        });

      }

      else if (isVideo && videoCount < this.maxVideos) {

        const previewUrl = URL.createObjectURL(file);

        this.uploadedFiles.push({
          file,
          type: 'VIDEO',
          url: previewUrl,
          name: file.name,
          isNew: true
        });

      }

    });
  }

  // ==========================
  // SUBMIT
  // ==========================

  onSubmit(): void {

    const newFiles = this.uploadedFiles
      .filter(f => f.isNew && f.file)
      .map(f => f.file!) as File[];

    if (newFiles.length === 0) {
      console.log('Aucun nouveau fichier à uploader.');
      return;
    }

    this.photoVideosService.uploadDocuments(newFiles).subscribe({
      next: () => {

        // reset input
        this.fileInput.nativeElement.value = '';

        // recharge depuis backend
        this.loadDocuments();
      },
      error: (err) => {
        console.error('Erreur upload', err);
      }
    });
  }

  // ==========================
  // HELPERS pour TON HTML
  // ==========================

  isImage(item: any): boolean {
    return item.type === 'PHOTO';
  }

  isVideo(item: any): boolean {
    return item.type === 'VIDEO';
  }

  getFilePreview(item: any): string {
    return item.url;
  }

  removeFile(item: any): void {

    // si nouveau fichier → suppression locale
    if (item.isNew) {
      if (item.url) {
        URL.revokeObjectURL(item.url);
      }
      this.uploadedFiles = this.uploadedFiles.filter(f => f !== item);
    }

    // si fichier existant → ici tu peux appeler DELETE backend
    else {
      console.log('Suppression backend à implémenter');
    }
  }
}
