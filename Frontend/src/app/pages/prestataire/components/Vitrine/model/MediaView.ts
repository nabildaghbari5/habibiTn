interface MediaView {
  id?: number;              // présent si vient du backend
  file?: File;              // présent si upload local
  type: 'PHOTO' | 'VIDEO';
  url: string;              // base64 (API) ou objectURL (local)
  name: string;
  isLocal: boolean;
}
