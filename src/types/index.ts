
export interface Fort {
  id: string;
  name: string;
  yearBuilt: string;
  history: string;
  ruler: string;
  location: string;
  state: string;
  region: string;
  image: string;
  coordinates: [number, number];
  facts: string[];
  significance: string;
  relatedFigures: string[];
  relatedEvents: string[];
  heritageStatus: string;
  notableFeature: string;
  moreInfo?: string;
}

export interface HistoricalFigure {
  id: string;
  name: string;
  title: string;
  birthYear: number;
  deathYear?: number;
  biography: string;
  achievements?: string[];
  image: string;
  quote?: string;
  timeline?: TimelineEvent[];
  category: string;
  relatedForts: string[];
  relatedEvents: string[];
  moreInfo: string;
}

export interface TimelineEvent {
  year: number;
  event: string;
}

export interface SpecialDay {
  id: string;
  date: string;
  title: string;
  year?: number;
  description: string;
  significance: string;
  category: string;
  moreInfo?: string;
  latitude?: number;
  longitude?: number;
  heritageStatus?: string | null;
  relatedForts: string[];
  relatedFigures: string[];
}
