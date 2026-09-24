export interface Film {
  id: string;
  title: string;
  year: number;
  rating: number;
  posterUrl: string;
}

export interface Genre {
  id: string;
  title: string;
  count: number;
  icon: string;
  badgeBg: string;
  badgeText: string;
  countColor: string;
  films: Film[];
}