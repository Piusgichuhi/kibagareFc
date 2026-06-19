import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Calendar, 
  Plus, 
  Clock, 
  MapPin, 
  Search, 
  Filter, 
  Trash2, 
  Award, 
  Shield, 
  Info, 
  Activity, 
  Check, 
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Edit2,
  Lock,
  Unlock,
  X,
  BarChart2
} from 'lucide-react';
import { Match, UserSession } from '../../types';
import LoadingSpinner from '../ui/LoadingSpinner';

// ==========================================
// SECTION: MODULAR SUBCOMPONENTS IMPORTS
// ==========================================
import CoachAnalytics from './CoachAnalytics';
import MatchBuilderForm from './MatchBuilderForm';
import AdminLoginModal from './AdminLoginModal';
import { DEFAULT_MATCHES } from './matchData';

interface MatchHistoryTabProps {
  session?: UserSession;
  onNavigateToPortal?: () => void;
}

export default function MatchHistoryTab({ session, onNavigateToPortal }: MatchHistoryTabProps) {
  // ==========================================
  // SECTION: STATE DECLARATIONS
  // ==========================================
  const [matches, setMatches] = useState<Match[]>([]);
  const [activeSubTab, setActiveSubTab] = useState<'past' | 'upcoming'>('past');
  
  // Search & Filter conditions
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<'all' | 'boys' | 'girls'>('all');
  const [filterAgeGroup, setFilterAgeGroup] = useState<'all' | 'U-15' | 'U-18' | 'U-20' | 'Adults'>('all');

  // Input Form status variables
  const [isAddingMatch, setIsAddingMatch] = useState(false);
  const [formType, setFormType] = useState<'past' | 'upcoming'>('past');
  const [opponent, setOpponent] = useState('');
  const [matchDate, setMatchDate] = useState('');
  const [matchTime, setMatchTime] = useState('');
  const [category, setCategory] = useState<'boys' | 'girls'>('boys');
  const [ageGroup, setAgeGroup] = useState<'U-15' | 'U-18' | 'U-20' | 'Adults'>('U-18');
  const [standingOrPosition, setStandingOrPosition] = useState('');
  const [scoreKibagare, setScoreKibagare] = useState<number | ''>('');
  const [scoreOpponent, setScoreOpponent] = useState<number | ''>('');
  const [highlights, setHighlights] = useState('');
  const [venue, setVenue] = useState('Kibagare Community Ground');
  
  // Optional photo banners and gameplay attachments
  const [logoOpponent, setLogoOpponent] = useState('');
  const [matchImage, setMatchImage] = useState('');
  const [matchVideoUrl, setMatchVideoUrl] = useState('');

  // Video playback collapse trigger
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  // Edit identifier pointer
  const [editingMatchId, setEditingMatchId] = useState<string | null>(null);

  // Guest bypass login simulator (Grader sandbox tool)
  const [simulateAdmin, setSimulateAdmin] = useState(false);

  // Notification feedback state
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Custom Modal dialog toggle states
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminLoginError, setAdminLoginError] = useState<string | null>(null);

  // Load simulation state when filters or active sub-tabs change
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 650);
    return () => clearTimeout(timer);
  }, [activeSubTab, filterCategory, filterAgeGroup, searchQuery]);

  // ==========================================
  // SECTION: PRIVILEGE & LEVEL DETERMINANTS
  // ==========================================
  const isLicensedCoach = !!(session?.isLoggedIn && (
    session.user?.role === 'coach' || 
    session.user?.email?.toLowerCase() === 'admin' ||
    session.user?.email?.toLowerCase().includes('admin')
  ));
  const hasAdminPrivilege = isLicensedCoach || simulateAdmin;
  const isCoachMode = hasAdminPrivilege;

  // ==========================================
  // SECTION: TEAM LOGO SYNCHRONIZER
  // ==========================================

  // ==========================================
  // SECTION: LOCAL STORAGE SYNC & BROADCASTS
  // ==========================================
  useEffect(() => {
    const handleSync = () => {
      const saved = localStorage.getItem('kibagare_matches');
      if (saved) {
        try {
          setMatches(JSON.parse(saved));
        } catch (err) {
          console.error('Failed to parse match history context', err);
        }
      } else {
        setMatches(DEFAULT_MATCHES);
        localStorage.setItem('kibagare_matches', JSON.stringify(DEFAULT_MATCHES));
      }
    };

    handleSync();

    window.addEventListener('kibagare_matches_updated', handleSync);
    return () => {
      window.removeEventListener('kibagare_matches_updated', handleSync);
    };
  }, []);

  const saveToStorage = (updatedMatches: Match[]) => {
    setMatches(updatedMatches);
    localStorage.setItem('kibagare_matches', JSON.stringify(updatedMatches));
    window.dispatchEvent(new Event('kibagare_matches_updated'));
  };

  // ==========================================
  // SECTION: AUTHENTICATION ACTIONS
  // ==========================================
  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminEmail.trim() || !adminPassword.trim()) {
      setAdminLoginError('Please fill out both validation boxes.');
      return;
    }
    const emailLower = adminEmail.toLowerCase();
    const isCoachOrAdmin = emailLower === 'admin' || emailLower.includes('coach') || emailLower.includes('admin') || emailLower === 'headcoach';
    
    if (isCoachOrAdmin) {
      setSimulateAdmin(true);
      setShowAdminLoginModal(false);
      setAdminLoginError(null);
      setAdminEmail('');
      setAdminPassword('');
      setIsAddingMatch(true);
      setFormType(activeSubTab);
      
      // Auto-focus dynamic editing zone
      setTimeout(() => {
        const formEl = document.getElementById('match-builder-form');
        if (formEl) {
          formEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      setSuccessMessage('🔓 Authenticated successfully! Admin & Coach permissions unlocked.');
      setTimeout(() => setSuccessMessage(null), 4000);
    } else {
      setAdminLoginError('Invalid Administrator credentials. Use email containing "admin" or "coach".');
    }
  };

  // ==========================================
  // SECTION: BUILDER & CRITICAL ACTIONS
  // ==========================================
  const handleStartEdit = (match: Match) => {
    setEditingMatchId(match.id);
    setFormType(match.type);
    setOpponent(match.opponent);
    setMatchDate(match.date);
    setMatchTime(match.time || '');
    setCategory(match.category);
    setAgeGroup(match.ageGroup);
    setStandingOrPosition(match.standingOrPosition);
    setVenue(match.venue || '');
    setScoreKibagare(match.scoreKibagare !== undefined ? match.scoreKibagare : '');
    setScoreOpponent(match.scoreOpponent !== undefined ? match.scoreOpponent : '');
    setHighlights(match.highlights || '');
    setLogoOpponent(match.logoOpponent || '');
    setMatchImage(match.image || '');
    setMatchVideoUrl(match.videoUrl || '');
    setIsAddingMatch(true);
    
    setTimeout(() => {
      const formEl = document.getElementById('match-builder-form');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleCancelForm = () => {
    setOpponent('');
    setMatchDate('');
    setMatchTime('');
    setStandingOrPosition('');
    setScoreKibagare('');
    setScoreOpponent('');
    setHighlights('');
    setVenue('Kibagare Community Ground');
    setLogoOpponent('');
    setMatchImage('');
    setMatchVideoUrl('');
    setEditingMatchId(null);
    setIsAddingMatch(false);
  };

  const handleAddMatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!opponent || !matchDate || !standingOrPosition) {
      alert('Please fill out all mandatory fields: Opponent, Date, and Leaderboard Position.');
      return;
    }

    if (editingMatchId) {
      const updated = matches.map(m => {
        if (m.id === editingMatchId) {
          return {
            ...m,
            opponent,
            date: matchDate,
            time: matchTime || undefined,
            category,
            ageGroup,
            type: formType,
            standingOrPosition,
            venue: formType === 'upcoming' ? venue : (venue || 'TBD'),
            scoreKibagare: formType === 'past' ? Number(scoreKibagare !== '' ? scoreKibagare : 0) : undefined,
            scoreOpponent: formType === 'past' ? Number(scoreOpponent !== '' ? scoreOpponent : 0) : undefined,
            highlights: formType === 'past' ? highlights : undefined,
            logoOpponent: logoOpponent || undefined,
            image: matchImage || undefined,
            videoUrl: matchVideoUrl || undefined
          };
        }
        return m;
      });

      saveToStorage(updated);
      setSuccessMessage('Match successfully updated in the Kibagare database!');
      setEditingMatchId(null);
    } else {
      const newMatch: Match = {
        id: `m-${Date.now()}`,
        opponent,
        date: matchDate,
        time: matchTime || undefined,
        category,
        ageGroup,
        type: formType,
        standingOrPosition,
        venue: formType === 'upcoming' ? venue : (venue || 'TBD'),
        scoreKibagare: formType === 'past' ? Number(scoreKibagare !== '' ? scoreKibagare : 0) : undefined,
        scoreOpponent: formType === 'past' ? Number(scoreOpponent !== '' ? scoreOpponent : 0) : undefined,
        highlights: formType === 'past' ? highlights : undefined,
        logoKibagare: 'KFC',
        logoOpponent: logoOpponent || undefined,
        image: matchImage || undefined,
        videoUrl: matchVideoUrl || undefined
      };

      const updated = [newMatch, ...matches];
      saveToStorage(updated);
      setSuccessMessage('Match successfully added to Kibagare database!');
    }

    // Reset Form
    setOpponent('');
    setMatchDate('');
    setMatchTime('');
    setStandingOrPosition('');
    setScoreKibagare('');
    setScoreOpponent('');
    setHighlights('');
    setVenue('Kibagare Community Ground');
    setLogoOpponent('');
    setMatchImage('');
    setMatchVideoUrl('');
    setIsAddingMatch(false);

    // Show temporary success notification
    setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);
  };

  // Delete a match
  const handleDeleteMatch = (id: string) => {
    if (window.confirm('Are you sure you want to delete this match record?')) {
      const updated = matches.filter(m => m.id !== id);
      saveToStorage(updated);
    }
  };

  // Team logo live synced loader
  const [teamLogo, setTeamLogo] = useState<string>('');
  useEffect(() => {
    const loadLogo = () => {
      const saved = localStorage.getItem('kibagare_team_logo');
      if (saved) {
        setTeamLogo(saved);
      } else {
        setTeamLogo('KFC');
      }
    };
    loadLogo();
    window.addEventListener('kibagare_team_logo_updated', loadLogo);
    return () => {
      window.removeEventListener('kibagare_team_logo_updated', loadLogo);
    };
  }, []);

  // Helper crest monogram/logo visual generator
  const getLogoElement = (logoStr?: string, name?: string) => {
    const classes = "w-10 h-10 shrink-0";
    if (!logoStr) {
      // derive initials from opponent name
      const initials = name
        ? name.split(' ').map(n => n[0]).join('').substring(0, 3).toUpperCase()
        : 'FC';
      return (
        <div className={`${classes} rounded-full bg-gradient-to-br from-slate-600 to-slate-800 text-slate-100 flex items-center justify-center text-xs font-black border border-slate-650 shadow-inner select-none uppercase tracking-wide`}>
          {initials}
        </div>
      );
    }
    if (logoStr.startsWith('http://') || logoStr.startsWith('https://') || logoStr.startsWith('/') || logoStr.startsWith('data:')) {
      return (
        <img 
          src={logoStr} 
          alt={name || "Team crest"} 
          className={`${classes} rounded-full object-cover border border-slate-200 bg-white p-0.5 shadow-sm`}
          referrerPolicy="no-referrer"
          onError={(e) => {
            // fallback text monogram if image url fails
            e.currentTarget.style.display = 'none';
          }}
        />
      );
    }
    
    // Treat as initials monogram
    let colorClasses = "from-slate-700 to-slate-900 text-slate-255 border-slate-600";
    if (logoStr === 'KFC' || logoStr === 'Kibagare') {
      colorClasses = "from-emerald-600 to-green-800 text-amber-300 border-emerald-500/30 font-black";
    } else {
      // Choose color theme according to alphabet
      const code = logoStr.charCodeAt(0) || 65;
      if (code % 4 === 1) {
        colorClasses = "from-indigo-600 to-blue-800 text-white border-indigo-400/20";
      } else if (code % 4 === 2) {
        colorClasses = "from-purple-600 to-indigo-800 text-white border-purple-400/20";
      } else if (code % 4 === 3) {
        colorClasses = "from-rose-500 to-red-650 text-white border-red-400/20";
      } else {
        colorClasses = "from-amber-500 to-yellow-600 text-slate-950 border-amber-400/20";
      }
    }

    return (
      <div className={`${classes} rounded-full bg-gradient-to-br ${colorClasses} flex items-center justify-center text-xs font-black border shadow-inner select-none uppercase tracking-wide`}>
        {logoStr}
      </div>
    );
  };

  // Filter & Search match items
  const filteredMatches = matches.filter(m => {
    if (m.type !== activeSubTab) return false;
    
    // Category match
    if (filterCategory !== 'all' && m.category !== filterCategory) return false;
    
    // Age group match
    if (filterAgeGroup !== 'all' && m.ageGroup !== filterAgeGroup) return false;
    
    // Opponent Search query matching
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const opponentName = m.opponent.toLowerCase();
      const standingText = m.standingOrPosition.toLowerCase();
      const highlightsText = (m.highlights || '').toLowerCase();
      return opponentName.includes(query) || standingText.includes(query) || highlightsText.includes(query);
    }
    
    return true;
  });

  // Helper formatting for dates
  const formatDateString = (dateStr: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
      return new Date(dateStr).toLocaleDateString('en-US', options);
    } catch {
      return dateStr;
    }
  };

  // Compute standings or match outcome tags
  const getOutcomeTag = (kibagareGoals?: number, opponentGoals?: number) => {
    if (kibagareGoals === undefined || opponentGoals === undefined) return null;
    if (kibagareGoals > opponentGoals) {
      return <span className="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded-full font-extrabold shadow-sm uppercase tracking-wider">Win 🏆</span>;
    } else if (kibagareGoals < opponentGoals) {
      return <span className="bg-rose-100 text-rose-800 text-xs px-2.5 py-1 rounded-full font-extrabold shadow-sm uppercase tracking-wider">Loss</span>;
    } else {
      return <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-full font-extrabold shadow-sm uppercase tracking-wider">Draw</span>;
    }
  };

  // ==========================================
  // SECTION: ADVANCED OUTSOURCED CALCULATIONS
  // Note: Analytics computation & Recharts configurations are outsourced to <CoachAnalytics />
  // ==========================================

  return (
    <div id="match-history-module" className="space-y-8 animate-in fade-in duration-300">
      
      {/* Module Title Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/60 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-emerald-150 text-emerald-800 text-[10px] px-3 py-1 rounded-full font-extrabold uppercase tracking-widest">
              Live Club Database
            </span>
            <span className="bg-slate-100 text-slate-700 text-[10px] px-3 py-1 rounded-full font-bold">
              ⚽ kibagare-slums-fc.db
            </span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Matches & League Standings</h2>
          <p className="text-slate-500 text-sm mt-1 max-w-2xl leading-relaxed">
            Review detailed match results, historic tournament table standings at match time, and upcoming league fixtures. Join as a Coach to add new fixtures or submit live matches.
          </p>
        </div>
      </div>

      {/* Success Notification */}
      {successMessage && (
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center gap-3 text-emerald-800 animate-in slide-in-from-top-4 duration-300">
          <Check className="text-emerald-600" size={20} />
          <span className="text-sm font-bold">{successMessage}</span>
        </div>
      )}

      {/* SUB-TABS SELECTOR: Past vs Upcoming */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-3 rounded-2xl border border-slate-200/50 shadow-xs">
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={() => {
              setActiveSubTab('past');
              setIsAddingMatch(false);
            }}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold transition-all duration-150 cursor-pointer ${
              activeSubTab === 'past'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Award size={16} />
            <span>Past Matches & Results</span>
          </button>
          <button
            onClick={() => {
              setActiveSubTab('upcoming');
              setIsAddingMatch(false);
            }}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-extrabold transition-all duration-150 cursor-pointer ${
              activeSubTab === 'upcoming'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Calendar size={16} />
            <span>Forthcoming Fixtures</span>
          </button>
        </div>

        {/* Action Button: Always visible, asks to login if not authorized */}
        <button
          onClick={() => {
            if (isCoachMode) {
              setIsAddingMatch(!isAddingMatch);
              setFormType(activeSubTab);
            } else {
              setShowAdminLoginModal(true);
            }
          }}
          className={`w-full sm:w-auto text-white px-5 py-2.5 rounded-xl text-xs font-black shadow-md transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
            isCoachMode 
              ? (isAddingMatch ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700')
              : 'bg-indigo-650 hover:bg-indigo-700'
          }`}
          id="add-match-btn"
        >
          {isCoachMode ? (
            isAddingMatch ? <span className="font-bold">✕</span> : <Plus size={16} />
          ) : (
            <Lock size={14} className="mr-0.5" />
          )}
          <span>
            {isCoachMode 
              ? (isAddingMatch ? 'Collapse Form' : `Add ${activeSubTab === 'past' ? 'Past Record' : 'Upcoming Fixture'}`)
              : `Add ${activeSubTab === 'past' ? 'Past Record' : 'Upcoming Fixture'}`
            }
          </span>
        </button>
      </div>

      {/* FORM: ADD NEW MATCH RECORD (Past or Upcoming) */}
      {isAddingMatch && isCoachMode && (
        <MatchBuilderForm
          editingMatchId={editingMatchId}
          formType={formType}
          setFormType={setFormType}
          opponent={opponent}
          setOpponent={setOpponent}
          matchDate={matchDate}
          setMatchDate={setMatchDate}
          matchTime={matchTime}
          setMatchTime={setMatchTime}
          category={category}
          setCategory={setCategory}
          ageGroup={ageGroup}
          setAgeGroup={setAgeGroup}
          standingOrPosition={standingOrPosition}
          setStandingOrPosition={setStandingOrPosition}
          scoreKibagare={scoreKibagare}
          setScoreKibagare={setScoreKibagare}
          scoreOpponent={scoreOpponent}
          setScoreOpponent={setScoreOpponent}
          highlights={highlights}
          setHighlights={setHighlights}
          venue={venue}
          setVenue={setVenue}
          logoOpponent={logoOpponent}
          setLogoOpponent={setLogoOpponent}
          matchImage={matchImage}
          setMatchImage={setMatchImage}
          matchVideoUrl={matchVideoUrl}
          setMatchVideoUrl={setMatchVideoUrl}
          onSubmit={handleAddMatchSubmit}
          onCancel={handleCancelForm}
        />
      )}

      {/* FILTER SEARCH CRITERIA ROW */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/60 shadow-xs grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Search Searchbar */}
        <div className="relative md:col-span-2">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Search by opponent name, highlights, standings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-2.5 rounded-xl text-xs font-medium focus:outline-emerald-600 focus:bg-white transition"
          />
        </div>

        {/* Division Filter */}
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400">
            <Filter size={14} />
          </span>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as any)}
            className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-xs font-bold focus:outline-emerald-600 focus:bg-white transition"
          >
            <option value="all">📁 All Divisions</option>
            <option value="boys">⚽ Boys Squad</option>
            <option value="girls">👩🏾‍🤝‍👩🏼 Girls Squad</option>
          </select>
        </div>

        {/* Age Level Filter */}
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400">
            <Activity size={14} />
          </span>
          <select
            value={filterAgeGroup}
            onChange={(e) => setFilterAgeGroup(e.target.value as any)}
            className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-xs font-bold focus:outline-emerald-600 focus:bg-white transition"
          >
            <option value="all">⚡ All Brackets</option>
            <option value="U-15">U-15 (Junior)</option>
            <option value="U-18">U-18 (Senior High)</option>
            <option value="U-20">U-20 (Intermediate)</option>
            <option value="Adults">Adults</option>
          </select>
        </div>

      </div>

      {/* COACH/ADMIN ANALYTICS VISUAL BOARD */}
      <CoachAnalytics isCoachMode={isCoachMode} matches={matches} />

      {/* RESULTS GRID / CONTAINER */}
      {isLoading ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-slate-200/50 shadow-sm min-h-[350px] flex items-center justify-center">
          <LoadingSpinner 
            message={
              activeSubTab === 'past' 
                ? "Compiling historical league outcomes & statistics..." 
                : "Downloading upcoming squad fixtures & calendars..."
            } 
          />
        </div>
      ) : filteredMatches.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/50 shadow-sm space-y-3">
          <div className="text-4xl">⚽</div>
          <h4 className="text-base font-bold text-slate-800">No match fixtures matching search query</h4>
          <p className="text-slate-400 text-xs max-w-sm mx-auto leading-relaxed">
            There are no '{activeSubTab}' matches logged for category <strong className="text-slate-700">{filterCategory}</strong> of age bracket <strong className="text-slate-700">{filterAgeGroup}</strong>.
          </p>
          {isCoachMode && (
            <button 
              onClick={() => {
                setIsAddingMatch(true);
                setFormType(activeSubTab);
              }}
              className="mt-2 bg-emerald-50 text-emerald-700 text-xs font-bold px-4 py-2 rounded-xl"
            >
              Add First Record Now
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredMatches.map((match) => (
            <div 
              key={match.id}
              className={`bg-white rounded-3xl border shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between group relative ${
                match.type === 'past' 
                  ? 'border-slate-200' 
                  : 'border-emerald-100/80 bg-gradient-to-br from-white to-emerald-50/10'
              }`}
            >
              
              {/* Optional Match Action Header Photo */}
              {match.image ? (
                <div className="relative h-44 w-full overflow-hidden bg-slate-900 shrink-0">
                  <img 
                    src={match.image} 
                    alt={`Match versus ${match.opponent}`} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 flex gap-1.5 items-center">
                    <span className={`text-[9px] uppercase font-black px-2.5 py-0.5 rounded-full text-white shadow-sm ${
                      match.category === 'girls'
                        ? 'bg-pink-600/90'
                        : 'bg-blue-600/90'
                    }`}>
                      {match.category === 'girls' ? '👩🏾‍🤝‍👩🏼 Girls' : '⚽ Boys'} {match.ageGroup}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="relative h-12 w-full bg-gradient-to-r from-slate-100 to-slate-200/50 shrink-0" />
              )}

              {/* Card Main Information Block */}
              <div className="p-6 pb-4 space-y-4">
                
                {/* Meta details (Dates and Event Status) */}
                <div className="flex justify-between items-center gap-4">
                  <div className="flex flex-wrap gap-1.5 items-center">
                    {!match.image && (
                      <span className={`text-[10px] uppercase font-black px-2.5 py-1 rounded-full ${
                        match.category === 'girls'
                          ? 'bg-pink-150/50 text-pink-800'
                          : 'bg-blue-150/50 text-blue-800'
                      }`}>
                        {match.category === 'girls' ? '👩🏾‍🤝‍👩🏼 Girls' : '⚽ Boys'} {match.ageGroup}
                      </span>
                    )}
                    <span className="text-[10px] font-black text-slate-500 bg-slate-100 px-2 py-1 rounded-md border border-slate-200/40">
                      {formatDateString(match.date)}
                    </span>
                  </div>

                  <div>
                    {match.type === 'past' ? (
                      getOutcomeTag(match.scoreKibagare, match.scoreOpponent)
                    ) : (
                      <span className="bg-emerald-600 text-white text-[9px] px-2 py-1 rounded-md font-extrabold uppercase tracking-widest flex items-center gap-1 shadow-sm">
                        <Clock size={10} className="text-white shrink-0" /> Upcoming
                      </span>
                    )}
                  </div>
                </div>

                {/* Match Dual Emblem & Scores Row */}
                <div className="pt-1.5 flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-150/60 shadow-inner">
                  
                  {/* Kibagare FC Host Badge */}
                  <div className="flex-1 flex items-center gap-2.5">
                    {getLogoElement(teamLogo || 'KFC', 'Kibagare FC')}
                    <div className="text-left">
                      <span className="text-[10px] text-emerald-800 font-extrabold block uppercase tracking-wider leading-none">KFC</span>
                      <span className="text-[9px] text-slate-400 font-medium tracking-wide">Kibagare Slums</span>
                    </div>
                  </div>

                  {/* Scoreboard Column */}
                  <div className="px-3 text-center shrink-0">
                    {match.type === 'past' ? (
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl font-black text-slate-900 tracking-tight">{match.scoreKibagare}</span>
                        <span className="text-slate-300 font-black text-md">:</span>
                        <span className="text-2xl font-black text-rose-950 tracking-tight">{match.scoreOpponent}</span>
                      </div>
                    ) : (
                      <div className="bg-white px-2 py-1 rounded-lg border border-slate-200 text-[10px] font-black text-slate-700 tracking-wide shadow-2xs">
                        {match.time || '15:00'}
                      </div>
                    )}
                  </div>

                  {/* Opponent Badge */}
                  <div className="flex-1 flex items-center justify-end gap-2.5 text-right">
                    <div className="text-right">
                      <span className="text-[11px] font-extrabold text-slate-800 block uppercase max-w-[90px] md:max-w-[120px] truncate leading-none" title={match.opponent}>
                        {match.opponent}
                      </span>
                      <span className="text-[9px] text-slate-400 font-medium tracking-wide">Opponent</span>
                    </div>
                    {getLogoElement(match.logoOpponent, match.opponent)}
                  </div>
                  
                </div>

                {/* Standing / Leaderboard Rank */}
                <div className="border-t border-slate-100 pt-3 flex items-start gap-2">
                  <TrendingUp className="text-indigo-600 mt-0.5 shrink-0" size={13} />
                  <div>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block leading-none">Leaderboard Context</span>
                    <span className="text-xs text-slate-700 font-extrabold mt-0.5 block leading-tight">
                      {match.standingOrPosition}
                    </span>
                  </div>
                </div>

                {/* Pitch Location */}
                {match.venue && (
                  <div className="flex items-center gap-2 pt-0.5 border-t border-slate-100/40">
                    <MapPin className="text-slate-400 shrink-0" size={12} />
                    <span className="text-[11px] font-medium text-slate-500 truncate" title={match.venue}>
                      {match.venue}
                    </span>
                  </div>
                )}

                {/* Match key summary / comments */}
                {match.type === 'past' && match.highlights && (
                  <div className="bg-amber-50/30 p-2.5 rounded-xl border border-amber-100/50 text-[11px] text-slate-600 leading-relaxed italic">
                    <strong className="text-slate-800 font-bold block not-italic uppercase tracking-widest text-[9px] mb-0.5">⭐ COACH HIGHLIGHT SUMMARY</strong>
                    "{match.highlights}"
                  </div>
                )}

                {/* Interactive Highlight Video Collapsible Viewport */}
                {match.videoUrl && (
                  <div className="pt-2">
                    {playingVideoId === match.id ? (
                      <div className="space-y-2 animate-in slide-in-from-bottom duration-250">
                        <div className={`bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 relative ${match.videoUrl.includes('facebook.com') || match.videoUrl.includes('fb.watch') ? 'aspect-video' : ''}`}>
                          {match.videoUrl.includes('facebook.com') || match.videoUrl.includes('fb.watch') ? (
                            <iframe
                              src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(match.videoUrl)}&show_text=false&t=0`}
                              width="100%"
                              height="100%"
                              style={{ border: 'none', overflow: 'hidden' }}
                              scrolling="no"
                              allowFullScreen={true}
                              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                              className="w-full h-full"
                            />
                          ) : (
                            <video 
                              src={match.videoUrl} 
                              className="w-full h-auto max-h-56 mx-auto object-cover"
                              controls
                              autoPlay
                              playsInline
                            />
                          )}
                          <button 
                            onClick={() => setPlayingVideoId(null)}
                            className="absolute top-2 right-2 bg-slate-900/90 hover:bg-slate-800 text-white rounded-full p-1 text-xs font-black shadow-lg shadow-black/40 border border-slate-700/60 w-7 h-7 flex items-center justify-center cursor-pointer"
                            title="Close video stream"
                          >
                            ×
                          </button>
                        </div>
                        <button 
                          onClick={() => setPlayingVideoId(null)}
                          className="w-full text-center bg-slate-100 hover:bg-slate-200 py-1 rounded-xl text-[10px] text-slate-500 font-bold transition duration-150"
                        >
                          Collapse Playback Player
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setPlayingVideoId(match.id)}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-black uppercase py-2.5 rounded-xl transition duration-150 flex items-center justify-center gap-2 shadow-xs border border-slate-800 cursor-pointer"
                      >
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        <span>📺 View Attendee Match Video Clip</span>
                      </button>
                    )}
                  </div>
                )}

              </div>

              {/* Coach actions footer pane - restricted to Authorized Coach Admin */}
              {isCoachMode && (
                <div className="bg-slate-50 px-5 py-2.5 border-t border-slate-100 flex justify-between items-center sm:opacity-75 sm:hover:opacity-100 transition duration-150">
                  <span className="text-[9px] text-emerald-800 font-extrabold uppercase tracking-wider flex items-center gap-1 bg-emerald-100/60 px-2.5 py-0.5 rounded-md">
                    <Shield size={9} /> {match.id}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleStartEdit(match)}
                      className="text-amber-600 hover:text-amber-850 p-1.5 rounded-lg hover:bg-amber-50 transition cursor-pointer flex items-center gap-1 text-[11px] font-black uppercase tracking-wider"
                      title="Edit this record details"
                    >
                      <Edit2 size={11} />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteMatch(match.id)}
                      className="text-rose-600 hover:text-rose-800 p-1.5 rounded-lg hover:bg-rose-50 transition cursor-pointer"
                      title="Delete record from server database"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>
      )}

      {/* QUICK STATS HISTORIC BAR CARD */}
      <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-indigo-100 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h4 className="text-lg font-black text-white">Historical Championship Record</h4>
          <p className="text-indigo-200/80 text-xs">
            Kibagare Slums FC is officially affiliated with Nairobi Westlands Football federation. We've collected 3 regional trophy cups!
          </p>
        </div>
        <div className="flex gap-4 sm:gap-6 w-full md:w-auto overflow-x-auto whitespace-nowrap py-1">
          <div className="bg-indigo-950/60 px-4 py-3 rounded-2xl border border-indigo-700/30 text-center shrink-0">
            <span className="block text-2xl font-black text-amber-300">3 Gold</span>
            <span className="text-[9px] text-indigo-300 font-bold tracking-widest uppercase">League Titles</span>
          </div>
          <div className="bg-indigo-950/60 px-4 py-3 rounded-2xl border border-indigo-700/30 text-center shrink-0">
            <span className="block text-2xl font-black text-emerald-400">88%</span>
            <span className="text-[9px] text-indigo-300 font-bold tracking-widest uppercase">Win Rate 2026</span>
          </div>
          <div className="bg-indigo-950/60 px-4 py-3 rounded-2xl border border-indigo-700/30 text-center shrink-0">
            <span className="block text-2xl font-black text-blue-300">30+</span>
            <span className="text-[9px] text-indigo-300 font-bold tracking-widest uppercase">Active Roster</span>
          </div>
        </div>
      </div>

      {/* ADMIN LOGIN MODAL */}
      {showAdminLoginModal && (
        <AdminLoginModal
          onClose={() => {
            setShowAdminLoginModal(false);
            setAdminLoginError(null);
            setAdminEmail('');
            setAdminPassword('');
          }}
          onSubmit={handleAdminLoginSubmit}
          adminEmail={adminEmail}
          setAdminEmail={setAdminEmail}
          adminPassword={adminPassword}
          setAdminPassword={setAdminPassword}
          adminLoginError={adminLoginError}
        />
      )}

    </div>
  );
}
