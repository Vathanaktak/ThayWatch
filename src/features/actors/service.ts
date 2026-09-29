import { Actor } from "./types";

export const MOCK_ACTORS: Actor[] = [
  {
    id: "a-1",
    name: "Hwang Min Hyun",
    nationality: "South Korean",
    knownFor: "Study Group",
    birthday: "August 9, 1995",
    biography: "Hwang Min-hyun is an acclaimed South Korean actor and artist known for high-octane action choreography and emotional depth. He leads the hit webtoon adaptation Study Group as Yoon Ga-min.",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    backdropUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1600&q=80",
    additionalFilms: ["Alchemy of Souls", "Live On"],
    filmography: [
      { id: "f-sg1", title: "Study Group", year: 2025, rating: 9.4, posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400" },
      { id: "f-aos", title: "Alchemy of Souls", year: 2022, rating: 8.8, posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400" },
    ]
  },
  {
    id: "a-2",
    name: "Shin Soo Hyun",
    nationality: "South Korean",
    knownFor: "Study Group",
    birthday: "February 27, 1996",
    biography: "Shin Soo-hyun is a versatile South Korean actress celebrated for sharp comedic timing and fierce screen charisma. She portrays Lee Ji-woo in Study Group.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    backdropUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1600&q=80",
    additionalFilms: ["Duty After School"],
    filmography: [
      { id: "f-sg2", title: "Study Group", year: 2025, rating: 9.4, posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400" },
      { id: "f-das", title: "Duty After School", year: 2023, rating: 8.2, posterUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=400" }
    ]
  },
  {
    id: "a-3",
    name: "Hong Min-gi",
    nationality: "South Korean",
    knownFor: "Study Group",
    birthday: "January 14, 2002",
    biography: "Hong Min-gi is a rising powerhouse in Korean cinema and drama, recognized for commanding presence as Pi Han-wool in Study Group.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    backdropUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1600&q=80",
    filmography: [
      { id: "f-sg3", title: "Study Group", year: 2025, rating: 9.4, posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400" }
    ]
  },
  {
    id: "a-4",
    name: "Lee Jong-hyun",
    nationality: "South Korean",
    knownFor: "Study Group",
    birthday: "May 15, 1999",
    biography: "Lee Jong-hyun brings raw grit, emotional realism, and high energy to every production, starring as Kim Se-hyun in Study Group.",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    backdropUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1600&q=80",
    filmography: [
      { id: "f-sg4", title: "Study Group", year: 2025, rating: 9.4, posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400" }
    ]
  },
  {
    id: "james-holloway",
    name: "James Holloway",
    nationality: "American",
    knownFor: "Stellar Requiem",
    birthday: "March 14, 1978",
    biography: "James Holloway is an acclaimed American stage and screen actor known for his quiet intensity and subtle comedic timing.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600",
    backdropUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200",
    filmography: [
      { id: "f1", title: "Stellar Requiem", year: 2024, rating: 8.5, posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400" },
    ]
  },
  {
    id: "elena-voss",
    name: "Elena Voss",
    nationality: "German",
    knownFor: "Shadow Protocol",
    birthday: "July 28, 1989",
    biography: "Elena Voss began her career in European theatre before transitioning to film, quickly distinguishing herself with an extraordinary range that spans intelligent thrillers to emotionally complex dramas. Her international appeal and multilingual fluency have made her one of the most versatile actors working today.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600",
    backdropUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200",
    additionalFilms: ["Crimson Harbinger"],
    filmography: [
      { id: "f1", title: "Shadow Protocol", year: 2024, rating: 8.5, posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400" },
      { id: "f2", title: "Crimson Harbinger", year: 2024, rating: 8.4, posterUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=400" },
      { id: "f3", title: "Dark Meridian", year: 2023, rating: 7.2, posterUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400" },
      { id: "f4", title: "The Glass Garden", year: 2023, rating: 8.5, posterUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=400" }
    ]
  },
  {
    id: "marcus-reid",
    name: "Marcus Reid",
    nationality: "British",
    knownFor: "The Neon Meridian",
    birthday: "November 5, 1991",
    biography: "Marcus Reid is a British actor known for leading roles in science fiction and period dramas.",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600",
    backdropUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200",
    filmography: []
  },
  {
    id: "sophia-laurent",
    name: "Sophia Laurent",
    nationality: "French",
    knownFor: "The Wandering Glass",
    birthday: "April 12, 1993",
    biography: "Sophia Laurent is a French film actress with numerous awards in European film festivals.",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600",
    backdropUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200",
    filmography: []
  },
  {
    id: "adrian-cale",
    name: "Adrian Cale",
    nationality: "Australian",
    knownFor: "Iron Sovereign",
    birthday: "August 30, 1985",
    biography: "Adrian Cale is an Australian actor recognized for action cinema and character roles.",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600",
    backdropUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200",
    filmography: []
  },
  {
    id: "zara-mitchell",
    name: "Zara Mitchell",
    nationality: "Canadian",
    knownFor: "Viper's Nest",
    birthday: "January 19, 1995",
    biography: "Zara Mitchell is a Canadian rising star in psychological thrillers and streaming originals.",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600",
    backdropUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200",
    filmography: []
  },
  {
    id: "oliver-hayes",
    name: "Oliver Hayes",
    nationality: "Irish",
    knownFor: "Dark Meridian",
    birthday: "December 3, 1982",
    biography: "Oliver Hayes is an Irish actor celebrated for character work in independent films.",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600",
    backdropUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1200",
    filmography: []
  },
  {
    id: "nadia-osei",
    name: "Nadia Osei",
    nationality: "Ghanaian-British",
    knownFor: "The Glass Garden",
    birthday: "February 10, 1990",
    biography: "Nadia Osei is a versatile performer across London theatre and international cinema.",
    avatarUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600",
    backdropUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200",
    filmography: []
  },
  {
    id: "rafael-torres",
    name: "Rafael Torres",
    nationality: "Mexican",
    knownFor: "Quantum Fracture",
    birthday: "June 21, 1987",
    biography: "Rafael Torres is a Mexican actor starring in hit thrillers across North and Latin America.",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600",
    backdropUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1200",
    filmography: []
  },
  {
    id: "chloe-vance",
    name: "Chloe Vance",
    nationality: "American",
    knownFor: "Fracture Point",
    birthday: "September 15, 1994",
    biography: "Chloe Vance is an American drama actress based in Los Angeles.",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600",
    backdropUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200",
    filmography: []
  },
  {
    id: "thomas-ward",
    name: "Thomas Ward",
    nationality: "American",
    knownFor: "The Lost Horizon",
    birthday: "May 8, 1975",
    biography: "Thomas Ward is an American veteran actor with over twenty years of major credits.",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600",
    backdropUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200",
    filmography: []
  },
  {
    id: "ines-moreau",
    name: "Ines Moreau",
    nationality: "Belgian",
    knownFor: "The Wandering Glass",
    birthday: "October 24, 1992",
    biography: "Ines Moreau is a Belgian film star known for arthouse feature films.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600",
    backdropUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200",
    filmography: []
  }
];