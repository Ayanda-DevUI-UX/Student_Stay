export interface Listing {
  id: number;
  title: string;
  location: string;
  price: number;
  image: string;
  description: string;
  amenities: string[];
  type: 'Private Room' | 'Shared' | 'Studio' | 'Apartment';
  distanceToCampus: string;
  rating: number;
  reviews: number;
  host: {
    name: string;
    avatar: string;
    verified: boolean;
  };
}

export type ViewState = 'explore' | 'saved' | 'messages' | 'profile';
export type TabState = 'list' | 'map';

export interface FilterState {
  minPrice: number;
  maxPrice: number;
  type: string[];
}