/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Player, Coach, ClubNews } from './types';

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: '/src/assets/images/kibagare_team_portrait_1781642240016.jpg',
    title: 'Kibagare Slums FC Family',
    subtitle: 'Nurturing hope, discipline, and outstanding soccer talent in Nairobi since 2005',
    badge: 'REAL TEAM MEMORIES',
  },
  {
    id: 'slide-2',
    image: '/src/assets/images/kibagare_field_action_1781642225166.jpg',
    title: 'Passionate Field Action',
    subtitle: 'Witness high-intensity matches and standard-setting teamwork directly from our home turf',
    badge: 'MATCH ACTION',
  },
  {
    id: 'slide-3',
    image: '/src/assets/images/cartoon_soccer_boys_girls_1781906068725.jpg',
    title: 'Youth Squad & Creative Art',
    subtitle: 'Explore our vibrant community space and cartoon art celebrations that fuel young children\'s imaginations!',
    badge: 'CARTOON FANART DISPLAY',
  }
];

export const COACHES: Coach[] = [
  {
    id: 'coach-1',
    name: 'Coach Juma',
    role: 'Head Coach & Founder',
    bio: 'Juma founded the club in 2018. Having grown up in Kibagare, he knows firsthand how football can provide guidance, discipline, and escape for neighborhood youth.',
    image: '/src/assets/images/coach_juma_portrait_1781642253908.jpg',
    experience: '8+ Years Coaching',
    specialty: 'Tactical play & Youth Mentorship'
  },
  {
    id: 'coach-2',
    name: 'Coach Amina',
    role: 'Assistant Coach & Girls Coordinator',
    bio: 'Former regional league midfielder, Amina ensures our girls squad has top-tier defensive guidance and runs community physical education programs.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80',
    experience: '5 Years Coaching',
    specialty: 'Midfield Transition & Community Outreach'
  },
  {
    id: 'coach-3',
    name: 'Coach Mwangi',
    role: 'Goalkeeper Trainer & Fitness Coach',
    bio: 'Mwangi handles reflexes, agility training, and sports psychology for all age groups in both categories.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
    experience: '6 Years Coaching',
    specialty: 'Goalkeeping Reflexes & Athletics Conditioning'
  }
];

export const PLAYERS: Player[] = [
  // Girls Team
  {
    id: 'g-1',
    name: 'Grace Mutua',
    role: 'Midfielder / Captain',
    category: 'girls',
    ageGroup: 'U-18',
    jerseyNumber: 10,
    emoji: '👩🏾',
    stats: { matchesPlayed: 32, goals: 14 },
    quote: 'Football gave me a voice. I play to make my female squad proud and show that girls can dominate!'
  },
  {
    id: 'g-2',
    name: 'Sarah Achieng',
    role: 'Forward / Winger',
    category: 'girls',
    ageGroup: 'U-18',
    jerseyNumber: 11,
    emoji: '👩🏾',
    stats: { matchesPlayed: 28, goals: 19 },
    quote: 'Speed is my super power. Every goal I strike belongs to the Kibagare community.'
  },
  {
    id: 'g-3',
    name: 'Amani Halima',
    role: 'Central Defender',
    category: 'girls',
    ageGroup: 'U-15',
    jerseyNumber: 4,
    emoji: '👧🏾',
    stats: { matchesPlayed: 20, goals: 1, cleanSheets: 12 },
    quote: 'Defense is about trust. We stand together like a steel wall.'
  },
  {
    id: 'g-4',
    name: 'Faith Nekesa',
    role: 'Goalkeeper',
    category: 'girls',
    ageGroup: 'U-18',
    jerseyNumber: 1,
    emoji: '👩🏾',
    stats: { matchesPlayed: 25, saves: 98, cleanSheets: 10 },
    quote: 'When you are in goal, you carry the hope of your whole team in your hands.'
  },

  // Boys Team
  {
    id: 'b-1',
    name: 'Brian Onyango',
    role: 'Striker / Captain',
    category: 'boys',
    ageGroup: 'U-18',
    jerseyNumber: 9,
    emoji: '🧑🏾',
    stats: { matchesPlayed: 45, goals: 34 },
    quote: 'Failure is not an option in Kibagare. We play with our blood, sweat, and absolute focus.'
  },
  {
    id: 'b-2',
    name: 'David Kiprop',
    role: 'Holding Midfielder',
    category: 'boys',
    ageGroup: 'U-18',
    jerseyNumber: 6,
    emoji: '🧑🏾',
    stats: { matchesPlayed: 41, goals: 8 },
    quote: 'Control the midfield, control the game. It is about patience and clever strategy.'
  },
  {
    id: 'b-3',
    name: 'Michael Wafula',
    role: 'Left Back',
    category: 'boys',
    ageGroup: 'U-15',
    jerseyNumber: 3,
    emoji: '👦🏾',
    stats: { matchesPlayed: 22, goals: 2, cleanSheets: 9 },
    quote: 'Running back and forth is hard work, but we do it to lift our group.'
  },
  {
    id: 'b-4',
    name: 'Eliud Nyongesa',
    role: 'Goalkeeper',
    category: 'boys',
    ageGroup: 'U-18',
    jerseyNumber: 12,
    emoji: '🧑🏾',
    stats: { matchesPlayed: 38, saves: 124, cleanSheets: 15 },
    quote: 'Every diving save keeps our boys dreams alive. We never give up.'
  },
  {
    id: 'b-5',
    name: 'Peter Kamau',
    role: 'Right Winger',
    category: 'boys',
    ageGroup: 'U-15',
    jerseyNumber: 7,
    emoji: '👦🏾',
    stats: { matchesPlayed: 18, goals: 11 },
    quote: 'Dribbling past defenders is how I express myself. We bring joy to the street.'
  }
];

export const CLUB_STATS = {
  totalBoys: 18,
  totalGirls: 12,
  foundedYear: 2018,
  trophies: 3,
  matchesThisYear: 32,
  mealsProvided: '1,200+'
};

export const RECENT_NEWS: ClubNews[] = [
  {
    id: 'n-1',
    title: 'Kibagare Girls secure local U-18 Cup Trophy!',
    summary: 'A dramatic penalty shootout win against Westlands Sports Club crowns a marvelous season of hard work.',
    date: 'June 10, 2026',
    category: 'Accomplishment',
  },
  {
    id: 'n-2',
    title: 'New Training Equipment Sponsorship!',
    summary: 'We thank our well-wishers who donated 15 brand new balls, bibs, and cone sets for our training sessions.',
    date: 'May 28, 2026',
    category: 'Community Support',
  },
  {
    id: 'n-3',
    title: 'Coaching Clinic with Regional Instructors',
    summary: 'Coach Juma and Coach Amina completed advanced technical courses to introduce modern tactical patterns to our youth squads.',
    date: 'May 14, 2026',
    category: 'Education',
  }
];
