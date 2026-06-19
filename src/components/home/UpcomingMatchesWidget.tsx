import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, ArrowRight, Trophy, Sparkles } from 'lucide-react';
import { Match } from '../../types';

interface UpcomingMatchesWidgetProps {
  onNavigateToHistory: () => void;
}

// Same fallback default matches as MatchHistoryTab
const DEFAULT_MATCHES: Match[] = [
  {
    id: 'm-1',
    opponent: 'Westlands Youth Academy',
    date: '2026-06-10',
    time: '15:00',
    category: 'girls',
    ageGroup: 'U-18',
    type: 'past',
    standingOrPosition: '1st Place (Cup Champions 🏆)',
    scoreKibagare: 2,
    scoreOpponent: 2,
    highlights: 'Faith Nekesa saved 3 vital penalties in the final shootout after a thrilling 2-2 draw!',
    venue: 'Kibagare Community Ground'
  },
  {
    id: 'm-2',
    opponent: 'Lavington United',
    date: '2026-06-03',
    time: '16:00',
    category: 'boys',
    ageGroup: 'U-18',
    type: 'past',
    standingOrPosition: '2nd Place in Elite Division',
    scoreKibagare: 3,
    scoreOpponent: 1,
    highlights: 'Brian Onyango scored a beautiful hat-trick to cement our place near the top of the table.',
    venue: 'Lavington Grounds'
  },
  {
    id: 'm-3',
    opponent: 'Kangemi Youth',
    date: '2026-05-25',
    time: '14:30',
    category: 'boys',
    ageGroup: 'U-15',
    type: 'past',
    standingOrPosition: '3rd Place in Junior League',
    scoreKibagare: 1,
    scoreOpponent: 0,
    highlights: 'Defender Michael Wafula scored a spectacular free-kick from 30 yards out.',
    venue: 'Kibagare Community Ground'
  },
  {
    id: 'm-4',
    opponent: 'Highridge Queens',
    date: '2026-05-18',
    time: '15:30',
    category: 'girls',
    ageGroup: 'U-15',
    type: 'past',
    standingOrPosition: '4th Place in Regional Cup',
    scoreKibagare: 0,
    scoreOpponent: 2,
    highlights: 'A tough physical game. Grace Mutua hit the post twice in the narrow second half.',
    venue: 'Highridge Complex'
  },
  {
    id: 'm-5',
    opponent: 'Runda Stars FC',
    date: '2026-06-20',
    time: '14:00',
    category: 'boys',
    ageGroup: 'U-18',
    type: 'upcoming',
    standingOrPosition: 'Chasing 1st Place (Currently 2nd)',
    venue: 'Kibagare Community Ground'
  },
  {
    id: 'm-6',
    opponent: 'Parklands Girls Academy',
    date: '2026-06-21',
    time: '15:30',
    category: 'girls',
    ageGroup: 'U-18',
    type: 'upcoming',
    standingOrPosition: 'Defending 1st Place (Cup Winners)',
    venue: 'Kibagare Community Ground'
  },
  {
    id: 'm-7',
    opponent: 'Gigiri Youngsters',
    date: '2026-06-27',
    time: '11:00',
    category: 'boys',
    ageGroup: 'U-15',
    type: 'upcoming',
    standingOrPosition: 'Aiming for Semifinals',
    venue: 'Gigiri School Fields'
  }
];

export default function UpcomingMatchesWidget({ onNavigateToHistory }: UpcomingMatchesWidgetProps) {
  const [upcomingMatches, setUpcomingMatches] = useState<Match[]>([]);

  useEffect(() => {
    const loadMatches = () => {
      const saved = localStorage.getItem('kibagare_matches');
      let matchesList: Match[] = [];
      if (saved) {
        try {
          matchesList = JSON.parse(saved);
        } catch (err) {
          console.error(err);
          matchesList = DEFAULT_MATCHES;
        }
      } else {
        matchesList = DEFAULT_MATCHES;
      }
      
      // Filter upcoming matches and sort by date ascending
      const filtered = matchesList
        .filter(m => m.type === 'upcoming')
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      
      setUpcomingMatches(filtered);
    };

    loadMatches();

    // Set up a listener for storage events as well (so it syncs across updates in developer view)
    window.addEventListener('storage', loadMatches);
    // Standard react-router or in-tab updates custom event for instant updates
    const handleSync = () => loadMatches();
    window.addEventListener('kibagare_matches_updated', handleSync);

    return () => {
      window.removeEventListener('storage', loadMatches);
      window.removeEventListener('kibagare_matches_updated', handleSync);
    };
  }, []);

  // Format Helper
  const formatDate = (dateStr: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    } catch {
      return dateStr;
    }
  };

  return (
    <div 
      id="upcoming-matches-widget" 
      className="md:col-span-2 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 border border-slate-800 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">📅</span>
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-emerald-400">Club Schedule</h4>
              <p className="text-[11px] text-slate-400 font-medium">Forthcoming Fixtures</p>
            </div>
          </div>
          <span className="bg-emerald-900/50 text-emerald-300 text-[9px] px-2 py-0.5 rounded-full font-black uppercase tracking-wider border border-emerald-800/40">
            Next on Pitch
          </span>
        </div>

        {upcomingMatches.length === 0 ? (
          <div className="text-center py-6 text-slate-400 space-y-2 bg-slate-900/40 rounded-2xl border border-slate-800/50">
            <span className="text-lg">⚽</span>
            <p className="text-xs font-medium">All caught up! No scheduled fixtures.</p>
            <p className="text-[10px] text-slate-500">Check back soon for upcoming tournaments.</p>
          </div>
        ) : (
          <div className="space-y-3.5 mt-2">
            {upcomingMatches.slice(0, 2).map((match) => (
              <div 
                key={match.id}
                className="bg-slate-900/65 hover:bg-slate-800/80 p-3.5 rounded-2xl border border-slate-800/60 transition duration-150 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
              >
                {/* Visual Left Block: Date Badge & Category info */}
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-b from-emerald-600 to-emerald-700 text-white p-2.5 rounded-xl text-center min-w-[56px] flex flex-col justify-center items-center font-sans tracking-tight shrink-0 shadow-sm">
                    <span className="text-[10px] font-black uppercase tracking-wider leading-none">
                      {new Date(match.date).toLocaleDateString('en-US', { month: 'short' }) || 'June'}
                    </span>
                    <span className="text-lg font-black leading-none mt-1">
                      {new Date(match.date).getDate() || '16'}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded-md ${
                        match.category === 'girls' 
                          ? 'bg-pink-900/40 text-pink-300 border border-pink-700/20' 
                          : 'bg-blue-900/40 text-blue-300 border border-blue-700/20'
                        }`}
                      >
                        {match.category === 'girls' ? '👩🏾‍🤝‍👩🏼 Girls' : '⚽ Boys'} {match.ageGroup}
                      </span>
                      {match.time && (
                        <span className="text-[10px] text-slate-400 font-semibold flex items-center gap-1">
                          <Clock size={10} /> {match.time}
                        </span>
                      )}
                    </div>
                    <h5 className="font-bold text-slate-100 text-sm tracking-tight">
                      vs {match.opponent}
                    </h5>
                  </div>
                </div>

                {/* Right block: Pitch / Venue name */}
                <div className="text-left sm:text-right w-full sm:w-auto border-t sm:border-t-0 border-slate-800/40 pt-2 sm:pt-0">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Pitch Stadium</span>
                  <div className="flex items-center sm:justify-end gap-1 text-slate-300 text-xs mt-0.5">
                    <MapPin size={11} className="text-emerald-500" />
                    <span className="max-w-[150px] truncate" title={match.venue}>
                      {match.venue || 'Kibagare Community Ground'}
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      <button 
        onClick={onNavigateToHistory}
        className="w-full mt-4 bg-slate-800 hover:bg-slate-750 hover:text-white text-slate-300 font-extrabold text-[11px] py-2 rounded-xl transition duration-150 cursor-pointer text-center border border-slate-700/50 flex items-center justify-center gap-1.5"
      >
        <span>Browse Match History & Leaderboard</span>
        <ArrowRight size={12} />
      </button>
    </div>
  );
}
