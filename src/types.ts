/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Player {
  id: string;
  name: string;
  role: string;
  category: 'boys' | 'girls';
  ageGroup: 'U-15' | 'U-18' | 'U-20' | 'Adults';
  emoji: string;
  jerseyNumber?: number;
  stats?: {
    matchesPlayed: number;
    goals?: number;
    saves?: number;
    cleanSheets?: number;
  };
  quote?: string;
}

export interface Coach {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  experience: string;
  specialty: string;
}

export interface ClubNews {
  id: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  imageUrl?: string;
}

export interface UserSession {
  user: {
    name: string;
    email: string;
    role: 'fan' | 'player' | 'coach';
    playerCategory?: 'boys' | 'girls';
    ageGroup?: string;
  } | null;
  isLoggedIn: boolean;
}

export interface Match {
  id: string;
  opponent: string;
  date: string;
  time?: string;
  category: 'boys' | 'girls';
  ageGroup: 'U-15' | 'U-18' | 'U-20' | 'Adults';
  type: 'past' | 'upcoming';
  standingOrPosition: string;
  scoreKibagare?: number;
  scoreOpponent?: number;
  highlights?: string;
  venue?: string;
  // Visual assets & Media embeds added
  logoKibagare?: string;
  logoOpponent?: string;
  image?: string;
  videoUrl?: string;
}

