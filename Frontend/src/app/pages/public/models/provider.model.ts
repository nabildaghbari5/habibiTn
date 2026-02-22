export interface Provider {
  name: string;
  rating: number;
  reviewCount: number;
  location: string;
  description: string;
  startingPrice: number;
  promotion: number;
  phone: string;
  images: string[];
  socialLinks: { platform: string; url: string }[];
  infos: string[];
  informationText: string;
}
