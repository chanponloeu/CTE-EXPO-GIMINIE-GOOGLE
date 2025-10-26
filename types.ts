
export enum ExpoStatus {
  UPCOMING = 'upcoming',
  ONGOING = 'ongoing',
  PAST = 'past'
}

export enum BoothStatus {
  AVAILABLE = 'available',
  PENDING = 'pending',
  BOOKED = 'booked'
}

export interface Booth {
  id: string;
  code: string;
  hall: string;
  size: string;
  type: string;
  price: number;
  status: BoothStatus;
  vendorId?: string;
  // SVG coordinates for the map
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Vendor {
  id: string;
  name: string;
  logoUrl: string;
  category: string;
  description: string;
  website: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logoUrl: string;
  tier: 'platinum' | 'gold' | 'silver';
}

export interface Expo {
  id: string;
  title: Record<string, string>;
  date: string;
  venue: Record<string, string>;
  bannerUrl: string;
  status: ExpoStatus;
  description: Record<string, string>;
  schedule: Record<string, { time: string; event: string }[]>;
  booths: Booth[];
  vendorIds: string[];
  sponsorIds: string[];
}
