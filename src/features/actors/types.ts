export interface FilmographyItem {
  id: string;
  title: string;
  year: number;
  rating: number;
  posterUrl: string;
}

export interface Actor {
  id: string;
  name: string;
  nationality: string;
  knownFor: string;
  birthday: string;
  biography: string;
  avatarUrl: string;
  backdropUrl: string;
  additionalFilms?: string[];
  filmography: FilmographyItem[];
}

export interface ActorFormValues {
  name: string;
  nationality: string;
  knownFor: string;
  birthday: string;
  biography: string;
  avatarUrl: string;
}