/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  User, LogIn, ClipboardCheck, Sparkles, AlertCircle, Heart, Award, ArrowRight, UserPlus, 
  HeartHandshake, Trash2, Calendar, Clock, MapPin, TrendingUp, Shield, Check, Plus,
  Settings, Upload, Image
} from 'lucide-react';
import { UserSession, Match } from '../../types';

interface AuthSectionProps {
  session: UserSession;
  onLogin: (session: UserSession) => void;
  onLogout: () => void;
}

export default function AuthSection({ session, onLogin, onLogout }: AuthSectionProps) {
  // Coach dynamic match database states
  const [matches, setMatches] = useState<Match[]>([]);
  const [successMsg, setSuccessMsg] = useState('');
  
  // Match Form states
  const [formType, setFormType] = useState<'past' | 'upcoming'>('past');
  const [coachOpponent, setCoachOpponent] = useState('');
  const [coachMatchDate, setCoachMatchDate] = useState('');
  const [coachMatchTime, setCoachMatchTime] = useState('');
  const [coachCategory, setCoachCategory] = useState<'boys' | 'girls'>('girls');
  const [coachAgeGroup, setCoachAgeGroup] = useState<'U-15' | 'U-18' | 'U-20' | 'Adults'>('U-18');
  const [coachStandingOrPosition, setCoachStandingOrPosition] = useState('');
  const [coachScoreKibagare, setCoachScoreKibagare] = useState<number | ''>('');
  const [coachScoreOpponent, setCoachScoreOpponent] = useState<number | ''>('');
  const [coachHighlights, setCoachHighlights] = useState('');
  const [coachVenue, setCoachVenue] = useState('Kibagare Community Ground');
  const [coachLogoOpponent, setCoachLogoOpponent] = useState('');
  const [coachMatchImage, setCoachMatchImage] = useState('');
  const [coachMatchVideoUrl, setCoachMatchVideoUrl] = useState('');

  // Admin-only Settings Panel State
  const [coachActiveTab, setCoachActiveTab] = useState<'fixtures' | 'settings'>('fixtures');
  
  // Custom Kibagare Team Logo State
  const [teamLogoBase64, setTeamLogoBase64] = useState<string>('');
  
  // Selected Match for Representative Asset uploads context
  const [selectedMatchId, setSelectedMatchId] = useState<string>('');
  const [matchImageBase64, setMatchImageBase64] = useState<string>('');
  const [matchLogoOpponentBase64, setMatchLogoOpponentBase64] = useState<string>('');

  // Status/Error messages inside settings tab
  const [settingsSuccessMsg, setSettingsSuccessMsg] = useState<string>('');
  const [settingsErrorMsg, setSettingsErrorMsg] = useState<string>('');

  // Load matches from storage and synchronize on real-time database updates
  useEffect(() => {
    const loadMatches = () => {
      const saved = localStorage.getItem('kibagare_matches');
      if (saved) {
        try {
          setMatches(JSON.parse(saved));
        } catch (err) {
          console.error(err);
        }
      }
    };
    loadMatches();
    window.addEventListener('kibagare_matches_updated', loadMatches);
    return () => window.removeEventListener('kibagare_matches_updated', loadMatches);
  }, []);

  // Sync team logo and synchronize on real-time database updates
  useEffect(() => {
    const loadLogo = () => {
      const savedLogo = localStorage.getItem('kibagare_team_logo');
      if (savedLogo) {
        setTeamLogoBase64(savedLogo);
      } else {
        setTeamLogoBase64('');
      }
    };
    loadLogo();
    window.addEventListener('kibagare_team_logo_updated', loadLogo);
    return () => window.removeEventListener('kibagare_team_logo_updated', loadLogo);
  }, []);

  // Update specific match asset uploader forms when changing selected match
  useEffect(() => {
    if (selectedMatchId) {
      const match = matches.find(m => m.id === selectedMatchId);
      if (match) {
        setMatchImageBase64(match.image || '');
        setMatchLogoOpponentBase64(match.logoOpponent || '');
      } else {
        setMatchImageBase64('');
        setMatchLogoOpponentBase64('');
      }
    } else {
      setMatchImageBase64('');
      setMatchLogoOpponentBase64('');
    }
  }, [selectedMatchId, matches]);

  // File Upload Handlers with Base64 Conversion (FileReader)
  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      setSettingsErrorMsg('Please select a valid image file (PNG, JPG, SVG).');
      return;
    }
    
    if (file.size > 2 * 1024 * 1024) {
      setSettingsErrorMsg('Warning: selected file exceeds 2MB. Please use smaller files for optimal storage.');
    } else {
      setSettingsErrorMsg('');
    }
    
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result && typeof event.target.result === 'string') {
        setTeamLogoBase64(event.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleMatchImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      setSettingsErrorMsg('Please select a valid image file.');
      return;
    }
    
    if (file.size > 2 * 1024 * 1024) {
      setSettingsErrorMsg('Warning: selected file exceeds 2MB. Please use smaller files for optimal storage.');
    } else {
      setSettingsErrorMsg('');
    }
    
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result && typeof event.target.result === 'string') {
        setMatchImageBase64(event.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleMatchOpponentLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      setSettingsErrorMsg('Please select a valid image file for opponent logo.');
      return;
    }
    
    if (file.size > 2 * 1024 * 1024) {
      setSettingsErrorMsg('Warning: selected file exceeds 2MB. Please use smaller files for optimal storage.');
    } else {
      setSettingsErrorMsg('');
    }
    
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result && typeof event.target.result === 'string') {
        setMatchLogoOpponentBase64(event.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveTeamLogo = (e: React.FormEvent) => {
    e.preventDefault();
    if (teamLogoBase64) {
      localStorage.setItem('kibagare_team_logo', teamLogoBase64);
      window.dispatchEvent(new Event('kibagare_team_logo_updated'));
      setSettingsSuccessMsg('🛡️ Official Kibagare Slums FC team logo updated and live!');
      setTimeout(() => setSettingsSuccessMsg(''), 5050);
    } else {
      localStorage.removeItem('kibagare_team_logo');
      window.dispatchEvent(new Event('kibagare_team_logo_updated'));
      setSettingsSuccessMsg('🛡️ Reset to standard club text monogram.');
      setTimeout(() => setSettingsSuccessMsg(''), 5050);
    }
  };

  const handleSaveMatchAssets = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMatchId) {
      setSettingsErrorMsg('Please choose a match record first.');
      return;
    }
    
    const updated = matches.map(m => {
      if (m.id === selectedMatchId) {
        return {
          ...m,
          image: matchImageBase64 || undefined,
          logoOpponent: matchLogoOpponentBase64 || undefined
        };
      }
      return m;
    });
    
    setMatches(updated);
    localStorage.setItem('kibagare_matches', JSON.stringify(updated));
    window.dispatchEvent(new Event('kibagare_matches_updated'));
    
    setSettingsSuccessMsg('🏆 Selected match visual images (action banner and opponent logo) updated!');
    setTimeout(() => setSettingsSuccessMsg(''), 5050);
  };

  const [isRegisterMode, setIsRegisterMode] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userRole, setUserRole] = useState<'fan' | 'player' | 'coach'>('player');
  const [playerCategory, setPlayerCategory] = useState<'boys' | 'girls'>('girls');
  const [ageGroup, setAgeGroup] = useState('U-18');
  const [position, setPosition] = useState('Midfielder');
  const [guardianName, setGuardianName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Dashboard states
  const [gearType, setGearType] = useState('Soccer Shoes');
  const [gearQty, setGearQty] = useState(1);
  const [gearSuccess, setGearSuccess] = useState(false);

  const handleSubmitedAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMessage('Please fill in email and password credentials.');
      return;
    }

    if (isRegisterMode && userRole === 'player' && !name.trim()) {
      setErrorMessage('Player name is required.');
      return;
    }

    // Process positive auth state
    const createdSession: UserSession = {
      isLoggedIn: true,
      user: {
        name: isRegisterMode ? (name || 'New Member') : email.split('@')[0],
        email: email,
        role: userRole,
        playerCategory: userRole === 'player' ? playerCategory : undefined,
        ageGroup: userRole === 'player' ? ageGroup : undefined
      }
    };

    onLogin(createdSession);
    setErrorMessage('');
  };

  const handleGearContribution = (e: React.FormEvent) => {
    e.preventDefault();
    setGearSuccess(true);
    setTimeout(() => {
      setGearSuccess(false);
    }, 4500);
  };

  // If already logged in, show user dashboard
  if (session.isLoggedIn && session.user) {
    const isPlayer = session.user.role === 'player';
    const isCoach = session.user.role === 'coach' || session.user.email?.toLowerCase().includes('coach') || session.user.email?.toLowerCase().includes('admin');

    const handleCoachAddMatch = (e: React.FormEvent) => {
      e.preventDefault();
      if (!coachOpponent.trim() || !coachMatchDate || !coachStandingOrPosition.trim()) {
        alert('Please fill out all mandatory fields: Opponent Name, Match Date, and Table Position / Standing details.');
        return;
      }

      const newMatch: Match = {
        id: 'match-' + Date.now(),
        opponent: coachOpponent.split(' ').map(w => w.charAt(0).toUpperCase() + w.substring(1)).join(' '),
        date: coachMatchDate,
        time: coachMatchTime || undefined,
        category: coachCategory,
        ageGroup: coachAgeGroup,
        type: formType,
        standingOrPosition: coachStandingOrPosition.trim(),
        venue: coachVenue.trim() || 'Kibagare Community Ground',
        scoreKibagare: formType === 'past' ? Number(coachScoreKibagare !== '' ? coachScoreKibagare : 0) : undefined,
        scoreOpponent: formType === 'past' ? Number(coachScoreOpponent !== '' ? coachScoreOpponent : 0) : undefined,
        highlights: formType === 'past' ? coachHighlights.trim() : undefined,
        logoKibagare: 'KFC',
        logoOpponent: coachLogoOpponent.trim().substring(0, 3).toUpperCase() || undefined,
        image: coachMatchImage.trim() || undefined,
        videoUrl: coachMatchVideoUrl.trim() || undefined
      };

      const updated = [newMatch, ...matches];
      setMatches(updated);
      localStorage.setItem('kibagare_matches', JSON.stringify(updated));
      window.dispatchEvent(new Event('kibagare_matches_updated'));

      // reset fields
      setCoachOpponent('');
      setCoachMatchDate('');
      setCoachMatchTime('');
      setCoachStandingOrPosition('');
      setCoachScoreKibagare('');
      setCoachScoreOpponent('');
      setCoachHighlights('');
      setCoachLogoOpponent('');
      setCoachMatchImage('');
      setCoachMatchVideoUrl('');

      setSuccessMsg(`🏆 Match versus '${newMatch.opponent}' is now live in the club history entries!`);
      setTimeout(() => setSuccessMsg(''), 5000);
    };

    const handleCoachDeleteMatch = (id: string, opponentName: string) => {
      if (window.confirm(`Are you absolutely sure you want to permanently delete the match against ${opponentName}?`)) {
        const updated = matches.filter(m => m.id !== id);
        setMatches(updated);
        localStorage.setItem('kibagare_matches', JSON.stringify(updated));
        window.dispatchEvent(new Event('kibagare_matches_updated'));
        setSuccessMsg(`🗑️ Deleted record of match against ${opponentName}.`);
        setTimeout(() => setSuccessMsg(''), 4000);
      }
    };

    return (
      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-xl overflow-hidden max-w-5xl mx-auto">
        <div className="bg-slate-900 p-6 sm:p-8 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-500/90 text-white px-2.5 py-1 rounded-md border border-emerald-400">
              {isCoach ? '👔 Coach Admin Console' : 'Personal Portal'}
            </span>
            <h2 className="text-2xl font-black flex items-center gap-2 pt-1 animate-in slide-in-from-left duration-200">
              👋🏾 Welcome, {session.user.name}! {isCoach && '⚽'}
            </h2>
            <p className="text-xs text-slate-300">
              Authenticated Account · {isCoach ? 'Head Coach / Administrator role' : `Member ID: ${session.user.email}`}
            </p>
          </div>
          <button
            onClick={onLogout}
            className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer"
          >
            Leave Portal
          </button>
        </div>

        {/* Success notification banner */}
        {successMsg && (
          <div className="bg-emerald-50 border-b border-emerald-150 text-emerald-800 p-4 font-bold text-xs flex items-center gap-2 animate-in slide-in-from-top-2">
            <Check size={14} className="text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="p-6 sm:p-8">
          {isCoach ? (
            /* COACH WORKSPACE PANEL */
            <div className="space-y-6">
              {/* Tab Navigation buttons */}
              <div className="flex border-b border-slate-100 pb-0 gap-3">
                <button
                  type="button"
                  onClick={() => setCoachActiveTab('fixtures')}
                  className={`pb-3 text-xs sm:text-sm uppercase font-black tracking-widest border-b-2 transition duration-200 cursor-pointer flex items-center gap-2 px-2 ${
                    coachActiveTab === 'fixtures'
                      ? 'border-emerald-600 text-slate-900 font-extrabold pb-3'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Calendar size={14} />
                  <span>Matches & Results database</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCoachActiveTab('settings')}
                  className={`pb-3 text-xs sm:text-sm uppercase font-black tracking-widest border-b-2 transition duration-200 cursor-pointer flex items-center gap-2 px-2 ${
                    coachActiveTab === 'settings'
                      ? 'border-emerald-600 text-slate-900 font-extrabold pb-3'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Settings size={14} />
                  <span>Club Logo & Match Images</span>
                </button>
              </div>

              {coachActiveTab === 'fixtures' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-200">
              
              {/* Form Input fields column: Add Match */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                    <h3 className="font-extrabold text-slate-800 text-xs sm:text-sm uppercase tracking-wider flex items-center gap-1.5">
                      <Plus size={16} className="text-emerald-600" />
                      Add Match Result / Upcoming Fixture
                    </h3>
                    <div className="flex bg-white p-1 rounded-lg text-[10px] font-bold border border-slate-200">
                      <button
                        type="button"
                        onClick={() => setFormType('past')}
                        className={`px-2.5 py-1 rounded-md transition cursor-pointer ${formType === 'past' ? 'bg-slate-900 text-white shadow-2xs' : 'text-slate-500 hover:text-slate-800'}`}
                      >
                        Result Record
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormType('upcoming')}
                        className={`px-2.5 py-1 rounded-md transition cursor-pointer ${formType === 'upcoming' ? 'bg-slate-900 text-white shadow-2xs' : 'text-slate-500 hover:text-slate-800'}`}
                      >
                        Upcoming
                      </button>
                    </div>
                  </div>

                  <form onSubmit={handleCoachAddMatch} className="space-y-4 text-xs font-semibold text-slate-700">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide block">Opposing Club / School *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Gigiri Youth, Nairobi FC"
                          className="w-full bg-white text-slate-800 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                          value={coachOpponent}
                          onChange={(e) => setCoachOpponent(e.target.value)}
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide block">Opponent Abbreviation / Logo Initials</label>
                        <input
                          type="text"
                          maxLength={3}
                          placeholder="e.g. GY, NFC (Max 3 chars)"
                          className="w-full bg-white text-slate-800 border border-slate-200 rounded-xl px-3 py-2.5 text-xs uppercase focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                          value={coachLogoOpponent}
                          onChange={(e) => setCoachLogoOpponent(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide block">Match Date *</label>
                        <input
                          type="date"
                          required
                          className="w-full bg-white text-slate-800 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                          value={coachMatchDate}
                          onChange={(e) => setCoachMatchDate(e.target.value)}
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide block">Kickoff Time</label>
                        <input
                          type="text"
                          placeholder="e.g. 15:30 EAT"
                          className="w-full bg-white text-slate-800 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                          value={coachMatchTime}
                          onChange={(e) => setCoachMatchTime(e.target.value)}
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide block">Pitch / Venue</label>
                        <input
                          type="text"
                          placeholder="e.g. Kibagare Community Ground"
                          className="w-full bg-white text-slate-800 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                          value={coachVenue}
                          onChange={(e) => setCoachVenue(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide block">Sub-Division Category</label>
                        <select
                          className="w-full bg-white text-slate-800 border border-slate-200 rounded-xl px-2 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                          value={coachCategory}
                          onChange={(e) => setCoachCategory(e.target.value as 'boys' | 'girls')}
                        >
                          <option value="girls">👩🏾 Girls Team</option>
                          <option value="boys">🧑🏾 Boys Team</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide block">Age Division</label>
                        <select
                          className="w-full bg-white text-slate-800 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                          value={coachAgeGroup}
                          onChange={(e) => setCoachAgeGroup(e.target.value as any)}
                        >
                          <option value="U-15">U-15 Juniors Division</option>
                          <option value="U-18">U-18 Youth Division</option>
                          <option value="U-20">U-20 Young Adults</option>
                          <option value="Adults">Kibagare Senior Division</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide block">Table Position / Standing Context *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 2nd place in Slum League, Round-of-16 cup fixture"
                        className="w-full bg-white text-slate-800 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                        value={coachStandingOrPosition}
                        onChange={(e) => setCoachStandingOrPosition(e.target.value)}
                      />
                    </div>

                    {formType === 'past' && (
                      <div className="bg-emerald-50/40 p-4 border border-emerald-100 rounded-2xl space-y-4 animate-in slide-in-from-top-1 duration-150">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[9px] text-emerald-800 font-black uppercase tracking-wide block">Kibagare Goals Score</label>
                            <input
                              type="number"
                              min={0}
                              className="w-full bg-white text-slate-800 border border-emerald-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
                              value={coachScoreKibagare}
                              onChange={(e) => setCoachScoreKibagare(e.target.value === '' ? '' : Number(e.target.value))}
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] text-red-800 font-black uppercase tracking-wide block">Opponent Goals Score</label>
                            <input
                              type="number"
                              min={0}
                              className="w-full bg-white text-slate-800 border border-rose-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-rose-450"
                              value={coachScoreOpponent}
                              onChange={(e) => setCoachScoreOpponent(e.target.value === '' ? '' : Number(e.target.value))}
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Coaches Match Highlights & Quotes</label>
                          <textarea
                            placeholder="Briefly state key scorers, brilliant saves, community match environment notes..."
                            rows={2}
                            className="w-full bg-white text-slate-800 border border-slate-200 rounded-xl px-3 py-2 text-[11px] focus:outline-none focus:ring-1 focus:ring-emerald-500"
                            value={coachHighlights}
                            onChange={(e) => setCoachHighlights(e.target.value)}
                          />
                        </div>
                      </div>
                    )}

                    <div className="bg-slate-200/40 p-4 border border-slate-200 rounded-2xl space-y-3">
                      <h4 className="text-[10px] font-black text-slate-700 uppercase tracking-wider">Media Attachments (Optional)</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                        <div className="space-y-1">
                          <span className="block text-slate-400 text-[9px] font-bold uppercase">Action Photo Banner URL</span>
                          <input
                            type="url"
                            placeholder="https://example.com/photo.jpg"
                            className="w-full bg-white text-slate-800 border border-slate-150 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none"
                            value={coachMatchImage}
                            onChange={(e) => setCoachMatchImage(e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <span className="block text-slate-400 text-[9px] font-bold uppercase">Highlight MP4 Video Stream URL</span>
                          <input
                            type="url"
                            placeholder="https://example.com/video.mp4"
                            className="w-full bg-white text-slate-800 border border-slate-150 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none"
                            value={coachMatchVideoUrl}
                            onChange={(e) => setCoachMatchVideoUrl(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-emerald-750 hover:bg-emerald-700 active:scale-95 text-white py-3 rounded-xl transition duration-150 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-emerald-950/10"
                    >
                      <Check size={14} />
                      <span>Release Match to Live Database</span>
                    </button>
                  </form>
                </div>
              </div>

              {/* Match List column on Right side: view existing indices and delete with Trash buttons */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white border border-slate-200 rounded-3xl p-5 space-y-4 shadow-2xs">
                  <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center gap-1.5">
                    <Shield size={14} className="text-slate-500" />
                    Live Matches Directory ({matches.length})
                  </h3>

                  <div className="space-y-3.5 max-h-[520px] overflow-y-auto pr-1">
                    {matches.length === 0 ? (
                      <p className="text-[11px] text-slate-400 py-4 text-center italic">No records present in local database.</p>
                    ) : (
                      matches.map((m) => (
                        <div key={m.id} className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/60 flex justify-between items-center gap-3 hover:bg-slate-100/60 transition duration-150">
                          <div className="space-y-1 text-left">
                            <div className="flex items-center gap-1.5">
                              <span className={`text-[8px] uppercase font-black px-1.5 py-0.5 rounded ${m.category === 'girls' ? 'bg-pink-100 text-pink-700' : 'bg-blue-100 text-blue-700'}`}>
                                {m.category === 'girls' ? '👩🏾 Girls' : '⚽ Boys'} {m.ageGroup}
                              </span>
                              <span className="text-[8px] text-slate-400 font-bold">{m.date}</span>
                            </div>
                            <h4 className="text-xs font-black text-slate-800 uppercase tracking-tight">
                              KFC vs {m.opponent}
                            </h4>
                            <p className="text-[9px] text-slate-400 font-medium">
                              {m.type === 'past' 
                                ? `Score: ${m.scoreKibagare} : ${m.scoreOpponent}` 
                                : `Upcoming · Kickoff: ${m.time || '15:00'}`}
                            </p>
                          </div>
                          <button
                            onClick={() => handleCoachDeleteMatch(m.id, m.opponent)}
                            className="text-rose-500 hover:text-rose-700 hover:bg-rose-50 p-2 rounded-xl transition cursor-pointer"
                            title="Delete this record"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

                </div>
              ) : (
                /* ADMIN-ONLY SETTINGS PANEL CONTAINER */
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  {settingsSuccessMsg && (
                    <div className="bg-emerald-50 border border-emerald-150 text-emerald-800 p-4 rounded-2xl font-bold text-xs flex items-center gap-2.5 animate-bounce shadow-xs">
                      <Check size={16} className="text-emerald-600 shrink-0" />
                      <span>{settingsSuccessMsg}</span>
                    </div>
                  )}

                  {settingsErrorMsg && (
                    <div className="bg-rose-50 border border-rose-150 text-rose-800 p-4 rounded-2xl font-bold text-xs flex items-center gap-2.5 animate-pulse shadow-xs">
                      <AlertCircle size={16} className="text-rose-600 shrink-0" />
                      <span>{settingsErrorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-slate-700">
                    
                    {/* Column 1: Core Official Team Logo branding */}
                    <div className="lg:col-span-5 space-y-6">
                      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-5">
                        <div>
                          <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                            <Shield size={16} className="text-emerald-600" />
                            Official Club Crest logo
                          </h3>
                          <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                            Set the primary identity logo of Kibagare Slums FC. This graphic will be displayed dynamically across the live scoreboards and schedule listings.
                          </p>
                        </div>

                        {/* Current Logo Preview */}
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col items-center justify-center space-y-3 shadow-inner shadow-slate-200">
                          <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Dynamic App-Wide Preview</span>
                          {teamLogoBase64 ? (
                            <img 
                              src={teamLogoBase64} 
                              alt="Official Kibagare Slums FC crest logo" 
                              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md bg-white p-0.5" 
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-600 to-green-800 text-amber-300 flex items-center justify-center text-3xl font-black border-4 border-white shadow-md select-none uppercase tracking-wide">
                              KFC
                            </div>
                          )}
                          <div className="text-center space-y-0.5">
                            <span className="text-xs font-black text-slate-900 block uppercase tracking-tight">Kibagare Slums FC</span>
                            <span className="text-[10px] text-emerald-700 font-black uppercase tracking-widest block">Home Team Crest</span>
                          </div>
                        </div>

                        {/* Logo Upload form form submission */}
                        <form onSubmit={handleSaveTeamLogo} className="space-y-4">
                          <div className="space-y-2">
                            <label className="text-[10px] text-slate-450 font-black uppercase tracking-wider block">Upload Logo File (Local Storage Limit: 2MB)</label>
                            
                            <div className="border-2 border-dashed border-slate-200 hover:border-emerald-500 rounded-2xl p-4 transition-all bg-slate-50/50 hover:bg-emerald-50/5 relative group cursor-pointer flex flex-col items-center justify-center text-center">
                              <input 
                                type="file" 
                                accept="image/*" 
                                onChange={handleLogoFileChange}
                                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                              />
                              <Upload size={20} className="text-slate-400 group-hover:text-emerald-600 transition-colors mb-2" />
                              <span className="text-xs font-black text-slate-805 block">Select Crest File</span>
                              <span className="text-[10px] text-slate-400 block mt-0.5">JPG, PNG, or SVG · Drag & drop</span>
                            </div>
                          </div>

                          <div className="flex gap-3 pt-2">
                            {teamLogoBase64 && (
                              <button
                                type="button"
                                onClick={() => {
                                  setTeamLogoBase64('');
                                  localStorage.removeItem('kibagare_team_logo');
                                  window.dispatchEvent(new Event('kibagare_team_logo_updated'));
                                  setSettingsSuccessMsg('🛡️ Reset custom logo to default KFC initials monogram.');
                                  setTimeout(() => setSettingsSuccessMsg(''), 4000);
                                }}
                                className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition cursor-pointer hover:scale-[1.01] active:scale-[0.99] duration-150"
                              >
                                Reset Monogram
                              </button>
                            )}
                            <button
                              type="submit"
                              className="flex-grow bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs py-2.5 rounded-xl transition hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-md flex items-center justify-center gap-1.5 duration-150"
                            >
                              <Check size={14} />
                              <span>Commit New Badge</span>
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>

                    {/* Column 2: Specific Match Visuals Editor (Representative Images) */}
                    <div className="lg:col-span-7 space-y-6">
                      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-5">
                        <div>
                          <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
                            <Image size={16} className="text-indigo-600" />
                            Match Assets Visual Customizer
                          </h3>
                          <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                            Upload high-impact representative images (action-play photos, crowd pictures, or event graphics) as base64 strings for any particular past results or upcoming fixtures.
                          </p>
                        </div>

                        {/* Match Picker Dropdown */}
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Choose Match Record To Edit</label>
                          <select
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-805 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition animate-none cursor-pointer"
                            value={selectedMatchId}
                            onChange={(e) => setSelectedMatchId(e.target.value)}
                          >
                            <option value="">-- Choose a Match to Edit Assets --</option>
                            {matches.map(m => (
                              <option key={m.id} value={m.id}>
                                KFC vs {m.opponent} [{m.date}] ({m.category === 'girls' ? 'Girls' : 'Boys'} {m.ageGroup})
                              </option>
                            ))}
                          </select>
                        </div>

                        {selectedMatchId ? (
                          <form onSubmit={handleSaveMatchAssets} className="space-y-5 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-700 animate-in fade-in duration-200">
                            
                            {/* Graphic asset previews */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-700">
                              {/* Match Action Photo Banner Preview */}
                              <div className="space-y-2">
                                <span className="text-[9px] text-slate-450 font-extrabold block uppercase tracking-wider">Active Match Action Photo Preview</span>
                                <div className="bg-slate-100 border border-slate-150 rounded-2xl h-32 w-full overflow-hidden flex items-center justify-center relative shadow-inner">
                                  {matchImageBase64 ? (
                                    <img 
                                      src={matchImageBase64} 
                                      alt="Match action preview" 
                                      className="w-full h-full object-cover" 
                                      referrerPolicy="no-referrer"
                                    />
                                  ) : (
                                    <div className="flex flex-col items-center text-slate-400 space-y-1 text-center p-3">
                                      <Image size={24} className="opacity-50" />
                                      <span className="text-[10px] font-bold">No Representative Banner Image</span>
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Opponent Logo Preview */}
                              <div className="space-y-2">
                                <span className="text-[9px] text-slate-455 font-extrabold block uppercase tracking-wider">Opponent Team Logo Preview</span>
                                <div className="bg-slate-100 border border-slate-150 rounded-2xl h-32 w-full flex flex-col items-center justify-center space-y-2 text-center p-2 shadow-inner">
                                  {matchLogoOpponentBase64 ? (
                                    matchLogoOpponentBase64.startsWith('data:') || matchLogoOpponentBase64.startsWith('http') || matchLogoOpponentBase64.startsWith('/') ? (
                                      <img 
                                        src={matchLogoOpponentBase64} 
                                        alt="Opponent team logo" 
                                        className="w-14 h-14 rounded-full object-cover border border-slate-200 bg-white p-0.5 shadow-sm" 
                                        referrerPolicy="no-referrer"
                                      />
                                    ) : (
                                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-650 to-blue-800 text-white flex items-center justify-center text-md font-black border border-indigo-400/20 shadow-inner select-none uppercase tracking-wide">
                                        {matchLogoOpponentBase64}
                                      </div>
                                    )
                                  ) : (
                                    <div className="flex flex-col items-center text-slate-400 space-y-1">
                                      <Shield size={24} className="opacity-50" />
                                      <span className="text-[10px] font-bold">No Custom Opponent Logo</span>
                                    </div>
                                  )}
                                  <div className="text-center">
                                    <span className="text-[10px] text-slate-500 font-extrabold uppercase">
                                      {matches.find(m => m.id === selectedMatchId)?.opponent || 'Opponent'}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Upload fields */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-450 font-black uppercase tracking-wider block">Upload Match Action Banner</label>
                                <div className="border-2 border-dashed border-slate-200 hover:border-indigo-500 rounded-xl p-3.5 transition-all bg-slate-50/50 hover:bg-indigo-50/5 relative group cursor-pointer flex flex-col items-center justify-center text-center">
                                  <input 
                                    type="file" 
                                    accept="image/*" 
                                    onChange={handleMatchImageFileChange}
                                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                                  />
                                  <Upload size={16} className="text-slate-400 group-hover:text-indigo-600 transition-colors mb-1.5" />
                                  <span className="text-[11px] font-bold text-slate-805 block">Choose Action Photo</span>
                                </div>
                              </div>

                              <div className="space-y-1.5">
                                <label className="text-[10px] text-slate-455 font-black uppercase tracking-wider block">Upload Opponent Crest Logo</label>
                                <div className="border-2 border-dashed border-slate-200 hover:border-indigo-500 rounded-xl p-3.5 transition-all bg-slate-50/50 hover:bg-indigo-50/5 relative group cursor-pointer flex flex-col items-center justify-center text-center">
                                  <input 
                                    type="file" 
                                    accept="image/*" 
                                    onChange={handleMatchOpponentLogoFileChange}
                                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                                  />
                                  <Upload size={16} className="text-slate-400 group-hover:text-indigo-600 transition-colors mb-1.5" />
                                  <span className="text-[11px] font-bold text-slate-805 block">Choose Opponent Crest</span>
                                </div>
                              </div>
                            </div>

                            {/* Text URL fallbacks */}
                            <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl space-y-2.5">
                              <span className="text-[9px] text-slate-500 font-extrabold uppercase tracking-wider block">Manual Image/Logo URL Link or Text Fallback</span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                  <span className="text-[9px] text-slate-400 uppercase font-bold block">Action Photo URL Link</span>
                                  <input 
                                    type="url" 
                                    placeholder="https://images.unsplash.com/photo-..."
                                    className="w-full bg-white text-slate-800 border border-slate-200 rounded-xl px-3 py-2 text-[11px] focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                                    value={matchImageBase64}
                                    onChange={(e) => setMatchImageBase64(e.target.value)}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <span className="text-[9px] text-slate-400 uppercase font-bold block">Opponent Logo URL or Monogram Code</span>
                                  <input 
                                    type="text" 
                                    placeholder="e.g. GY or custom image link"
                                    className="w-full bg-white text-slate-800 border border-slate-200 rounded-xl px-3 py-2 text-[11px] focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:bg-white"
                                    value={matchLogoOpponentBase64}
                                    onChange={(e) => setMatchLogoOpponentBase64(e.target.value)}
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="flex gap-3 justify-end pt-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setMatchImageBase64('');
                                  setMatchLogoOpponentBase64('');
                                }}
                                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                              >
                                Clear Form fields
                              </button>
                              <button
                                type="submit"
                                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-750 text-white font-black text-xs rounded-xl shadow-md transition hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center gap-1.5"
                              >
                                <Check size={14} />
                                <span>Save Match Assets</span>
                              </button>
                            </div>

                          </form>
                        ) : (
                          <div className="bg-slate-50 border border-slate-100 rounded-2xl py-8 px-4 flex flex-col items-center justify-center text-center space-y-2">
                            <Image size={32} className="text-slate-350 opacity-60 animate-bounce" />
                            <span className="text-xs font-extrabold text-slate-700 uppercase tracking-widest">Selected Match Information</span>
                            <p className="text-[11px] text-slate-450 max-w-sm">
                              Please select one of the registered fixtures or result records from the dropdown menu above selection to upload custom base64 graphics.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </div>
          ) : (
            /* STANDARD PLAYER/MEMBER PORTAL (Original code) */
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              
              {/* Dashboard Left column: Member stats & notices */}
              <div className="md:col-span-12 lg:col-span-7 space-y-6">
                <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 space-y-4">
                  <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-2">
                    <Sparkles size={16} className="text-yellow-500" />
                    Active Club Notifications & Alerts
                  </h3>

                  <div className="space-y-3.5 text-xs text-slate-600">
                    {isPlayer && (
                      <div className="flex items-start gap-3 bg-pink-50/50 p-3 rounded-xl border border-pink-100/50">
                        <span className="text-base select-none">🗓️</span>
                        <div>
                          <h4 className="font-bold text-pink-900 uppercase text-[10px]">Team Training Routine</h4>
                          <p className="text-[11px] mt-0.5 font-medium">
                            Your {session.user.playerCategory === 'girls' ? 'Girls U-18' : 'Boys U-18'} next drill session will begin on Thursday at 4:00 PM at the main field. Please arrive 15 minutes before setup.
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-start gap-3 bg-blue-50/50 p-3 rounded-xl border border-blue-100/50">
                      <span className="text-base select-none">👟</span>
                      <div>
                        <h4 className="font-bold text-blue-900 uppercase text-[10px]">Physical Gear Checkup</h4>
                        <p className="text-[11px] mt-0.5 font-medium">
                          All players needing new socks, shin guards, or replacement studs must report to Coach Juma before Wednesday’s conditioning play.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 bg-emerald-50/50 p-3 rounded-xl border border-emerald-100/50">
                      <span className="text-base select-none">🍲</span>
                      <div>
                        <h4 className="font-bold text-emerald-900 uppercase text-[10px]">Community Weekend Porridge Meal</h4>
                        <p className="text-[11px] mt-0.5 font-medium">
                          Following Saturday’s practice game, nutritional hot meals will be served to all registered boys and girls division members.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated Roster / Bio Details card */}
                <div className="bg-white border border-slate-200 rounded-3xl p-5 space-y-4 shadow-xs">
                  <h3 className="font-bold text-slate-900 text-sm">Member Certificate Details</h3>
                  <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                    <div className="bg-slate-50 p-3 rounded-xl">
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Roster Division</span>
                      <span className="font-extrabold text-slate-800 uppercase">
                        {isPlayer ? `${session.user.playerCategory} ${session.user.ageGroup}` : 'Associate Supporter'}
                      </span>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl">
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Clearance Status</span>
                      <span className="font-extrabold text-emerald-600">Active / Verified</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dashboard Right column: Pledge contribution simulator */}
              <div className="md:col-span-12 lg:col-span-5 bg-emerald-50/50 border border-emerald-200/60 rounded-3xl p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="font-extrabold text-emerald-800 text-sm uppercase tracking-wider flex items-center gap-1.5 border-b border-emerald-100 pb-2">
                    <HeartHandshake size={16} />
                    Support Kibagare Slums FC
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    As a registered associate parent, supporter, or teammate, you can record pledged sports supplies (balls, trainers, boots, bibs) to aid Kibagare children's developmental setup.
                  </p>

                  <form onSubmit={handleGearContribution} className="space-y-3.5 pt-2">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 uppercase font-black tracking-wide block">Select Gear Item</label>
                      <select 
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-850 text-[11px] focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        value={gearType}
                        onChange={(e) => setGearType(e.target.value)}
                      >
                        <option value="Leather Soccer Balls">Leather Soccer Balls</option>
                        <option value="Training Bibs">Training Bibs / Cones</option>
                        <option value="Studded Boots / Cleats">Studded Soccer Cleats/Boots</option>
                        <option value="First Aid Kits">First Aid / Medical Kits</option>
                        <option value="Youth Shinguards">Impact Shinguards</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 uppercase font-black tracking-wide block">Quantity (Pairs or Pieces)</label>
                      <input 
                        type="number" 
                        min={1} 
                        max={100} 
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-850 text-[11px] focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        value={gearQty}
                        onChange={(e) => setGearQty(Number(e.target.value))}
                      />
                    </div>

                    {gearSuccess && (
                      <div className="bg-emerald-600 text-white text-[10px] font-black p-3 rounded-lg border border-emerald-500 antialiased">
                        ✓ Thank you! Your pledge for ({gearQty}) unit(s) of {gearType} is registered. Coach Juma is notified.
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-slate-900 text-white text-xs font-bold py-2.5 rounded-xl hover:bg-slate-800 active:scale-95 transition cursor-pointer"
                    >
                      Pledge Supply Items
                    </button>
                  </form>
                </div>

                <div className="text-[10px] text-slate-400 mt-4 text-center">
                  We operate exclusively by donations and volunteer guidelines.
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    );
  }

  // Not Logged in state: Render authentic Join Club Registration Form
  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-xl overflow-hidden max-w-lg mx-auto">
      {/* Header decorative area */}
      <div className="bg-emerald-700 p-6 sm:p-8 text-white relative">
        <span className="text-[9px] font-black tracking-widest bg-yellow-400 text-slate-950 px-2 rounded uppercase block w-max mb-1 select-none">
          {isRegisterMode ? 'ENROLLMENT PORTAL' : 'MEMBER ACCESS'}
        </span>
        <h2 className="text-2xl font-black">
          {isRegisterMode ? '✨ Join Kibagare Slums Football Club' : '🔐 Member Sign In'}
        </h2>
        <p className="text-xs text-white/80 mt-1">
          {isRegisterMode 
            ? 'Become an active sports teammate, local coach assistant, or support fan' 
            : 'Access your active notifications, team training rosters, and supplies lists'}
        </p>
      </div>

      <div className="p-6 sm:p-8">
        <form onSubmit={handleSubmitedAuth} className="space-y-4">
          
          {/* Quick toggle mode */}
          <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold border border-slate-200/50">
            <button
              type="button"
              onClick={() => { setIsRegisterMode(true); setErrorMessage(''); }}
              className={`flex-1 py-2 text-center rounded-lg transition-all cursor-pointer ${
                isRegisterMode ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Register New Member
            </button>
            <button
              type="button"
              onClick={() => { setIsRegisterMode(false); setErrorMessage(''); }}
              className={`flex-1 py-2 text-center rounded-lg transition-all cursor-pointer ${
                !isRegisterMode ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Sign In Existing
            </button>
          </div>

          {errorMessage && (
            <div className="bg-rose-50 text-rose-800 text-xs p-3 rounded-lg border border-rose-100 flex items-center gap-1.5 font-semibold">
              <AlertCircle size={14} className="shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {isRegisterMode && (
            <div className="space-y-1">
              <label className="text-[10px] text-slate-500 uppercase font-black tracking-wide block">Your Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g., Brian Onyango, Sarah..."
                className="w-full text-slate-850 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-500 uppercase font-black tracking-wide block">Email Address</label>
              <input
                type="email"
                required
                placeholder="name@email.com"
                className="w-full text-slate-850 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-slate-500 uppercase font-black tracking-wide block">Secret Password</label>
              <input
                type="password"
                required
                minLength={4}
                placeholder="••••••••"
                className="w-full text-slate-850 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {isRegisterMode && (
            <>
              {/* Role Selection */}
              <div className="space-y-1 pt-1.5 border-t border-slate-100">
                <label className="text-[10px] text-slate-500 uppercase font-black tracking-wide block">Select Role</label>
                <div className="flex gap-2 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setUserRole('player')}
                    className={`flex-1 py-2 rounded-xl border text-center transition cursor-pointer ${
                      userRole === 'player'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    ⚽ Player Group
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserRole('coach')}
                    className={`flex-1 py-2 rounded-xl border text-center transition cursor-pointer ${
                      userRole === 'coach'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    📋 Assistant Coach
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserRole('fan')}
                    className={`flex-1 py-2 rounded-xl border text-center transition cursor-pointer ${
                      userRole === 'fan'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                        : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    📣 Support Fan
                  </button>
                </div>
              </div>

              {/* Player Specific Fields */}
              {userRole === 'player' && (
                <div className="bg-slate-50 p-4 border border-slate-200 rounded-2xl text-xs space-y-3 animate-in slide-in-from-top-1">
                  <h4 className="font-extrabold text-slate-800 text-[10px] uppercase tracking-wider">
                    Teammate Team Selection details
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-slate-700">
                    <div>
                      <span className="block text-[9px] text-slate-400 font-bold uppercase mb-0.5">Division</span>
                      <select 
                        value={playerCategory}
                        onChange={(e) => setPlayerCategory(e.target.value as 'boys' | 'girls')}
                        className="bg-white border border-slate-200 rounded-lg px-2 py-1.5 w-full text-slate-800 focus:outline-none"
                      >
                        <option value="girls">👩🏾 Girls Team</option>
                        <option value="boys">🧑🏾 Boys Team</option>
                      </select>
                    </div>

                    <div>
                      <span className="block text-[9px] text-slate-400 font-bold uppercase mb-0.5">Age Class</span>
                      <select 
                        value={ageGroup}
                        onChange={(e) => setAgeGroup(e.target.value)}
                        className="bg-white border border-slate-200 rounded-lg px-2 py-1.5 w-full text-slate-800 focus:outline-none"
                      >
                        <option value="U-15">U-15 Juniors Division</option>
                        <option value="U-18">U-18 Youth Division</option>
                        <option value="U-20">U-20 Young Adults</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-slate-700">
                    <div>
                      <span className="block text-[9px] text-slate-400 font-bold uppercase mb-0.5">Preferred Position</span>
                      <select 
                        value={position}
                        onChange={(e) => setPosition(e.target.value)}
                        className="bg-white border border-slate-200 rounded-lg px-2 py-1.5 w-full text-slate-800 focus:outline-none"
                      >
                        <option value="Striker">Striker / Attacker</option>
                        <option value="Midfielder">Playmaking Midfielder</option>
                        <option value="Defender">Solid Central Defender</option>
                        <option value="Goalkeeper">Secure Goalkeeper</option>
                      </select>
                    </div>

                    <div>
                      <span className="block text-[9px] text-slate-400 font-bold uppercase mb-0.5">Guardian / Parent Contact</span>
                      <input 
                        type="text"
                        required
                        placeholder="Father's or Mother's Name"
                        className="bg-white border border-slate-200 rounded-lg px-2 py-1. w-full text-slate-800 focus:outline-none"
                        value={guardianName}
                        onChange={(e) => setGuardianName(e.target.value)}
                      />
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 font-medium">
                    *By checking this form, you confirm that parent/guardian consent is granted for neighborhood matches.
                  </p>
                </div>
              )}
            </>
          )}

          <button
            type="submit"
            className="w-full bg-emerald-700 text-white font-bold text-xs py-3.5 rounded-xl hover:bg-emerald-600 active:scale-95 transition shadow-md shadow-emerald-950/15 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {isRegisterMode ? <UserPlus size={14} /> : <LogIn size={14} />}
            <span>{isRegisterMode ? 'Register Me and Open Portal' : 'Sign In to Portal'}</span>
          </button>
        </form>

        <div className="border-t border-slate-100 mt-6 pt-4 text-center text-[10px] text-slate-400">
          Kibagare Slums FC Website Portal is 100% cloud secure. Privacy policy active.
        </div>
      </div>
    </div>
  );
}
