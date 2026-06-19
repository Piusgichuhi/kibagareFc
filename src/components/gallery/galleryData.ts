/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GroundImage {
  id: string;
  title: string;
  image: string;
  category: 'Main Pitch' | 'Drills Area' | 'Infrastructure' | 'Scenery';
  description: string;
  dimensions?: string;
  location: string;
}

export interface GroundVideo {
  id: string;
  title: string;
  videoUrl: string;
  thumbnail: string;
  duration: string;
  views: string;
  description: string;
  category: string;
}

export interface FunImage {
  id: string;
  title: string;
  image: string;
  category: string;
  caption: string;
  initialLikes: number;
}

export interface CartoonImage {
  id: string;
  title: string;
  image: string;
  category: string;
  caption: string;
  initialLikes: number;
}

export const GROUND_IMAGES: GroundImage[] = [
  {
    id: 'g-img-1',
    title: 'Kibagare Bamboo Stadium Entrance',
    image: '/src/assets/images/stadium_entrance_1781905478224.jpg',
    category: 'Main Pitch',
    description: 'The iconic red gateway of Kibagare Slums FC, establishing hope, football discipline, and social solidarity since our founding in 2005.',
    dimensions: '100m x 64m',
    location: 'Kibagare Slums Central Ground'
  },
  {
    id: 'g-img-2',
    title: 'Match of the Week Poster Display',
    image: '/src/assets/images/match_poster_1781905507355.jpg',
    category: 'Infrastructure',
    description: 'Our modern match promotion layouts and banners highlighting elite community games against teams like the National Youth Service.',
    dimensions: 'Professional Graphic',
    location: 'Kibagare Stadium Notice Board'
  },
  {
    id: 'g-img-3',
    title: 'Kibagare Intense On-Field Action',
    image: '/src/assets/images/kibagare_field_action_1781642225166.jpg',
    category: 'Main Pitch',
    description: 'Our real youth squad in high-intensity action showing amazing footwork, energy, and determination during our weekly league games.',
    dimensions: '7.32m x 2.44m (Standard)',
    location: 'Main Field North Goal'
  },
  {
    id: 'g-img-4',
    title: 'Kibagare Slums FC Girls Squad',
    image: '/src/assets/images/kibagare_team_portrait_1781642240016.jpg',
    category: 'Infrastructure',
    description: 'Our girls squad posing together in their signature team athletic uniforms. Shows absolute discipline, pride, and family-like unity.',
    dimensions: 'Penalty Area Yard',
    location: 'Kibagare Valley Central Ground'
  },
  {
    id: 'g-img-5',
    title: 'Nairobi Soccer Complex Aerial Overflight',
    image: 'https://images.unsplash.com/photo-1508847154043-be12a3bab43a?w=800&auto=format&fit=crop&q=80',
    category: 'Scenery',
    description: 'Bird\'s eye overview of the collective communal grasslands. It shows how green spaces nurture active sporting hope in the middle of severe informal surroundings.',
    location: 'Kibagare Sector B Perimeter'
  }
];

export const GROUND_VIDEOS: GroundVideo[] = [
  {
    id: 'g-vid-1',
    title: 'Kibagare Ground Drone Overflight Tour',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-soccer-pitch-in-the-middle-of-a-4981-large.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&auto=format&fit=crop&q=80',
    duration: '0:28',
    views: '1,420+ Views',
    description: 'Witness the absolute expanse of the green environment, the pitch outline, and the lush trees surrounding our home neighborhood pitch from a drone perspective.',
    category: 'Drone Footage'
  },
  {
    id: 'g-vid-2',
    title: 'Tactical Agility & Feet Dribbling Drills',
    videoUrl: 'https://player.vimeo.com/external/371433846.sd.mp4?s=231268fa2ec332cb3907f59d5718dfd0ad51d7c3&profile_id=139&oauth2_token_id=57447761',
    thumbnail: 'https://images.unsplash.com/photo-1526232764835-e40088b21b81?w=500&auto=format&fit=crop&q=80',
    duration: '0:45',
    views: '980+ Views',
    description: 'Focus camera tracking short sprint acceleration, ball rollbacks, and fast cones weaving during Coach Amina\'s girls squad defense training.',
    category: 'Training Session'
  },
  {
    id: 'g-vid-3',
    title: 'U-18 Teammates Afternoon Match Play',
    videoUrl: 'https://player.vimeo.com/external/435674703.sd.mp4?s=7eb58ee9a59b9e59dffaa2061e80931ebc1bc74e&profile_id=165&oauth2_token_id=57447761',
    thumbnail: '/src/assets/images/kibagare_field_action_1781642225166.jpg',
    duration: '1:05',
    views: '2,150+ Views',
    description: 'High intensity 11-vs-11 internal scrimmage game. Watch the rapid short passing transition and goal shooting accuracy on our main dirt pitch.',
    category: 'Scrimmage Match'
  },
  {
    id: 'g-vid-4',
    title: 'Pure Victory Smiles & Squad Cheer',
    videoUrl: 'https://player.vimeo.com/external/454807490.sd.mp4?s=cb17646a51cc20d58548ec2840cfb1bd0300df6d&profile_id=165&oauth2_token_id=57447761',
    thumbnail: '/src/assets/images/kibagare_team_portrait_1781642240016.jpg',
    duration: '0:30',
    views: '1,850+ Views',
    description: 'A heartwarming, high-energy capture showing standard team high-fives, pure laughter, physical determination, and the mental strength of Kibagare youngsters.',
    category: 'Community Smiles'
  },
  {
    id: 'g-vid-fb-1',
    title: 'Kibagare Community Spotlight Reel',
    videoUrl: 'https://www.facebook.com/share/v/18nq822zst/',
    thumbnail: 'https://images.unsplash.com/photo-1516764400616-9795ea229959?w=500&auto=format&fit=crop&q=80',
    duration: 'Special Film',
    views: '4,100+ Views',
    description: 'Highlight feature showcasing the dedicated youth players, supportive parents, and training environment that keeps the Kibagare FC spirit thriving.',
    category: 'Featured Spotlight'
  }
];

export const FUN_IMAGES: FunImage[] = [
  {
    id: 'fun-1',
    title: 'Nutritious Porridge Gathering',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&auto=format&fit=crop&q=80',
    category: 'Nutrition Program',
    caption: 'Every Saturday after clean training sweeps, coaches serve hot nutritious porridge to our boys and girls squads to aid physical growth and support health.',
    initialLikes: 142
  },
  {
    id: 'fun-2',
    title: 'The Great Handshake of Respect',
    image: '/src/assets/images/captains_handshake_1781905521016.jpg',
    category: 'Mental Mentorship',
    caption: 'Captains and coaches sharing sport handshakes on the field at Bamboo Stadium, demonstrating fair play and sportsmanship.',
    initialLikes: 189
  },
  {
    id: 'fun-3',
    title: 'Girls Team Resilience',
    image: '/src/assets/images/kibagare_team_portrait_1781642240016.jpg',
    category: 'Squad Pride',
    caption: 'Our girls squad posing together in their local training kits. Discipline, athletic focus, and smiles form the core of the academy.',
    initialLikes: 254
  },
  {
    id: 'fun-4',
    title: 'CAF Flag Ceremony Debut',
    image: '/src/assets/images/national_stadium_1781905495866.jpg',
    category: 'Honors',
    caption: 'Honoring regional progress - displaying our "Celebrate Africa" banner high at Nyayo National Stadium!',
    initialLikes: 308
  }
];

export const CARTOON_IMAGES: CartoonImage[] = [
  {
    id: 'cartoon-1',
    title: 'Sunny Playmakers',
    image: '/src/assets/images/cartoon_soccer_boys_girls_1781906068725.jpg',
    category: 'Mascots & Art',
    caption: 'A bright anime-inspired recreation of training days on the fields of Kibagare, reminding us of childlike joy and play.',
    initialLikes: 412
  },
  {
    id: 'cartoon-2',
    title: 'Teammate Magic Celebration',
    image: '/src/assets/images/cartoon_goal_celebration_1781906082594.jpg',
    category: 'Fan Art',
    caption: 'A warm cartoon capture depicting the embrace, unity, and shared congratulations of scoring the winning match decider.',
    initialLikes: 389
  },
  {
    id: 'cartoon-3',
    title: 'The Cozy Arena',
    image: '/src/assets/images/cartoon_soccer_stadium_cozy_1781906097375.jpg',
    category: 'Pitch Dreams',
    caption: 'A heartwarming vector design of our dream community pitch, illustrating standard grass and clean marking lines.',
    initialLikes: 295
  },
  {
    id: 'cartoon-4',
    title: 'Championship golden Trophy',
    image: '/src/assets/images/cartoon_championship_trophy_1781906109600.jpg',
    category: 'Achievement Icons',
    caption: 'Our star mascot trophy cup emitting happy sparkles. Symbolizes striving for high academic and athletic achievements.',
    initialLikes: 531
  }
];
