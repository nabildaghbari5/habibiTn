export interface MediaItem {
  id: number;
  type: 'PHOTO' | 'VIDEO';
  url: string; // base64 string
}