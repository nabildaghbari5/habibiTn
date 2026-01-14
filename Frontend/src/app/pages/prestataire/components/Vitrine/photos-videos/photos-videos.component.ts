import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-photos-videos',
  templateUrl: './photos-videos.component.html',
  styleUrls: ['./photos-videos.component.scss']
})
export class PhotosVideosComponent implements OnInit {
  uploadedFiles: File[] = [];
  uploadedImages: File[] = [];
  uploadedVideos: File[] = [];
  
  maxPhotos = 10;
  maxVideos = 2;
  isDragging = false;

  constructor() {}

  ngOnInit(): void {
    // Load existing files if available
  }

  onFileSelected(event: any): void {
    const files = Array.from(event.target.files) as File[];
    this.processFiles(files);
    // Reset input
    event.target.value = '';
  }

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

  processFiles(files: File[]): void {
    files.forEach((file: File) => {
      if (this.isImage(file)) {
        if (this.uploadedImages.length < this.maxPhotos) {
          this.uploadedImages.push(file);
          this.uploadedFiles.push(file);
        } else {
          alert(`Vous ne pouvez télécharger que ${this.maxPhotos} photos maximum.`);
        }
      } else if (this.isVideo(file)) {
        if (this.uploadedVideos.length < this.maxVideos) {
          this.uploadedVideos.push(file);
          this.uploadedFiles.push(file);
        } else {
          alert(`Vous ne pouvez télécharger que ${this.maxVideos} vidéos maximum.`);
        }
      } else {
        alert('Type de fichier non autorisé. Veuillez télécharger uniquement des images ou des vidéos.');
      }
    });
  }

  isImage(file: File): boolean {
    return file.type.startsWith('image/');
  }

  isVideo(file: File): boolean {
    return file.type.startsWith('video/');
  }

  getFilePreview(file: File): string {
    if (this.isImage(file)) {
      return URL.createObjectURL(file);
    }
    return '';
  }

  removeFile(file: File): void {
    const index = this.uploadedFiles.indexOf(file);
    if (index > -1) {
      this.uploadedFiles.splice(index, 1);
      
      // Revoke object URL to free memory
      if (this.isImage(file)) {
        URL.revokeObjectURL(this.getFilePreview(file));
      }
      
      const imageIndex = this.uploadedImages.indexOf(file);
      if (imageIndex > -1) {
        this.uploadedImages.splice(imageIndex, 1);
      }
      
      const videoIndex = this.uploadedVideos.indexOf(file);
      if (videoIndex > -1) {
        this.uploadedVideos.splice(videoIndex, 1);
      }
    }
  }

  onSubmit(): void {
    const formData = {
      images: this.uploadedImages,
      videos: this.uploadedVideos,
      totalFiles: this.uploadedFiles.length
    };
    console.log('Media Form data:', formData);
    // TODO: Upload files to backend
  }
}
