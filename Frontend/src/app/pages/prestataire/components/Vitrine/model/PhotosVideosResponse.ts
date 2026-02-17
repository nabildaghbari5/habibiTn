export interface PhotosVideosResponse {
  id: number;
  type: 'PHOTO' | 'VIDEO';
  url: string; // base64 envoyé par le backend
}