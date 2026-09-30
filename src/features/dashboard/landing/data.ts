// src/features/show/services/show.service.ts
import { ShowDetails } from "./types";

export const STUDY_GROUP_DATA: ShowDetails = {
  id: "study-group-2025",
  title: "STUDY GROUP",
  koreanTitle: "스터디그룹 • 우리는 오늘도 싸운다 오직 공부하기 위해",
  subtitle: "Action / Webtoon Adaptation",
  rating: "15+",
  score: 9.4,
  year: 2025,
  episodes: 10,
  genres: ["Action", "School", "Thriller", "Martial Arts"],
  status: "TVING Original • Exclusive Premiere",
  network: "TVING",
  director: "Lee Jang-hoon",
  synopsis:
    "Yoon Ga-min wants nothing more than to focus on his studies and get into college, but his grades are rock-bottom while his combat ability is world-class. In a notorious vocational high school ruled by violent gangs, Ga-min forms an unlikely study group and fights to protect their future.",
  heroImage:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
  backdropImage:
    "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1600&q=80",
  actors: [
    {
      id: "a-1",
      name: "Hwang Min Hyun",
      character: "Yoon Ga-min",
      role: "Main Lead",
      characterBio: "Polite student by day, unstoppable knuckle brawler when his study mates are threatened.",
      imageUrl:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "a-2",
      name: "Shin Soo Hyun",
      character: "Lee Ji-woo",
      role: "Study Member",
      characterBio: "Sharp-witted tutor and Ga-min's fierce academic partner with secret martial arts training.",
      imageUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "a-3",
      name: "Hong Min-gi",
      character: "Pi Han-wool",
      role: "Chief Rival",
      characterBio: "The ruthless kingpin of Yusung Tech High school gang hierarchy.",
      imageUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "a-4",
      name: "Lee Jong-hyun",
      character: "Kim Se-hyun",
      role: "Vice Captain",
      characterBio: "Former delinquent who puts down his iron bat to study trigonometry.",
      imageUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    },
  ],
  selectedFilms: [
    {
      id: "f-1",
      title: "SQUID GAME 2",
      koreanTitle: "오징어 게임 시즌 2",
      year: 2024,
      rating: 8.8,
      genre: "Thriller / Survival",
      synopsis: "Gi-hun returns to the deadly contest with an undercover mission to dismantle the organizers.",
      posterUrl:
        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
      badgeIcon: "geometric",
    },
    {
      id: "f-2",
      title: "STUDY GROUP",
      koreanTitle: "스터디그룹 • 우리는 싸운다 공부하기 위해",
      year: 2025,
      rating: 9.4,
      genre: "Action / School",
      synopsis: "The fiercest high school study club ever assembled, protecting their grades with fists.",
      posterUrl:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
      badgeIcon: "crown",
    },
    {
      id: "f-3",
      title: "MOVING",
      koreanTitle: "무빙 • 초능력 히어로",
      year: 2023,
      rating: 9.1,
      genre: "Action / Sci-Fi",
      synopsis: "Superpowered teenagers and their retired secret agent parents face shadowy government hunters.",
      posterUrl:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "f-4",
      title: "ALL OF US ARE DEAD",
      koreanTitle: "지금 우리 학교는 2",
      year: 2024,
      rating: 8.7,
      genre: "Horror / Action",
      synopsis: "Trapped high school students navigate a terrifying outbreak that threatens their entire world.",
      posterUrl:
        "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80",
    },
  ],
  episodeList: [
    {
      id: "ep-1",
      episodeNumber: 1,
      title: "The Transfer Student with Glasses",
      duration: "52m",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
      overview:
        "Yoon Ga-min transfers into Yusung Tech High with a dream of passing the national university entrance exam, but gets challenged on day one.",
    },
    {
      id: "ep-2",
      episodeNumber: 2,
      title: "Forming the Study Circle",
      duration: "48m",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      overview:
        "Ga-min seeks out Lee Ji-woo to be the group's lead tutor. The school's 2nd-year gang tries to shake down their study room.",
    },
    {
      id: "ep-3",
      episodeNumber: 3,
      title: "Forbidden Knuckle Technique",
      duration: "50m",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
      overview:
        "When textbooks are destroyed, Ga-min takes off his glasses. The martial arts power he kept sealed shocks the entire campus.",
    },
    {
      id: "ep-4",
      episodeNumber: 4,
      title: "Midterm Exam & Blood Alliance",
      duration: "55m",
      thumbnailUrl:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      overview:
        "Pi Han-wool makes his move against the Study Group. The members must pass both their math exams and survive an all-out turf war.",
    },
  ],
};