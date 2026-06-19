import React from 'react';
import { Edit2, Award, Info } from 'lucide-react';

interface MatchBuilderFormProps {
  editingMatchId: string | null;
  formType: 'past' | 'upcoming';
  setFormType: (type: 'past' | 'upcoming') => void;
  opponent: string;
  setOpponent: (val: string) => void;
  matchDate: string;
  setMatchDate: (val: string) => void;
  matchTime: string;
  setMatchTime: (val: string) => void;
  category: 'boys' | 'girls';
  setCategory: (val: 'boys' | 'girls') => void;
  ageGroup: 'U-15' | 'U-18' | 'U-20' | 'Adults';
  setAgeGroup: (val: 'U-15' | 'U-18' | 'U-20' | 'Adults') => void;
  standingOrPosition: string;
  setStandingOrPosition: (val: string) => void;
  scoreKibagare: number | '';
  setScoreKibagare: (val: number | '') => void;
  scoreOpponent: number | '';
  setScoreOpponent: (val: number | '') => void;
  highlights: string;
  setHighlights: (val: string) => void;
  venue: string;
  setVenue: (val: string) => void;
  logoOpponent: string;
  setLogoOpponent: (val: string) => void;
  matchImage: string;
  setMatchImage: (val: string) => void;
  matchVideoUrl: string;
  setMatchVideoUrl: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export default function MatchBuilderForm({
  editingMatchId,
  formType,
  setFormType,
  opponent,
  setOpponent,
  matchDate,
  setMatchDate,
  matchTime,
  setMatchTime,
  category,
  setCategory,
  ageGroup,
  setAgeGroup,
  standingOrPosition,
  setStandingOrPosition,
  scoreKibagare,
  setScoreKibagare,
  scoreOpponent,
  setScoreOpponent,
  highlights,
  setHighlights,
  venue,
  setVenue,
  logoOpponent,
  setLogoOpponent,
  matchImage,
  setMatchImage,
  matchVideoUrl,
  setMatchVideoUrl,
  onSubmit,
  onCancel
}: MatchBuilderFormProps) {
  return (
    <form 
      onSubmit={onSubmit}
      className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-md space-y-6 animate-in slide-in-from-top duration-300"
      id="match-builder-form"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          {editingMatchId ? (
            <>
              <Edit2 size={20} className="text-amber-600 animate-pulse" />
              <h3 className="text-lg font-black leading-none text-slate-900">
                Editing Record vs '{opponent || 'Opponent'}'
              </h3>
            </>
          ) : (
            <>
              <Award size={20} className="text-emerald-600" />
              <h3 className="text-lg font-black leading-none text-emerald-800">
                Registering '{formType === 'past' ? 'Past Match Record' : 'Upcoming Fixture'}'
              </h3>
            </>
          )}
        </div>
        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setFormType('past')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black transition cursor-pointer ${
              formType === 'past' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Match Result
          </button>
          <button
            type="button"
            onClick={() => setFormType('upcoming')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black transition cursor-pointer ${
              formType === 'upcoming' ? 'bg-white text-slate-800 shadow-xs' : 'text-slate-500 hover:text-slate-705'
            }`}
          >
            Forthcoming
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Opponent Field */}
        <div>
          <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Opponent Club *</label>
          <input
            type="text"
            placeholder="e.g. Westlands Academy"
            value={opponent}
            onChange={(e) => setOpponent(e.target.value)}
            className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm focus:outline-emerald-600 focus:bg-white transition text-slate-900 font-medium"
            required
          />
        </div>

        {/* Date Field */}
        <div>
          <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Match Date *</label>
          <input
            type="date"
            value={matchDate}
            onChange={(e) => setMatchDate(e.target.value)}
            className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm focus:outline-emerald-600 focus:bg-white transition text-slate-900 font-medium"
            required
          />
        </div>

        {/* Time Field */}
        <div>
          <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Kickoff Time (Optional)</label>
          <input
            type="time"
            value={matchTime || ''}
            onChange={(e) => setMatchTime(e.target.value)}
            className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm focus:outline-emerald-600 focus:bg-white transition text-slate-900 font-medium"
          />
        </div>

        {/* Category selection */}
        <div>
          <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Kibagare Squad Division *</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as 'boys' | 'girls')}
            className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm focus:outline-emerald-600 focus:bg-white transition text-slate-900 font-medium"
          >
            <option value="boys">⚽ Boys Squad</option>
            <option value="girls">👩🏾‍🤝‍👩🏼 Girls Squad</option>
          </select>
        </div>

        {/* Age Group */}
        <div>
          <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Age bracket *</label>
          <select
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value as any)}
            className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm focus:outline-emerald-600 focus:bg-white transition text-slate-900 font-medium"
          >
            <option value="U-15">U-15 (Junior)</option>
            <option value="U-18">U-18 (Senior High)</option>
            <option value="U-20">U-20 (Intermediate)</option>
            <option value="Adults">Adults</option>
          </select>
        </div>

        {/* Standing/Position at that time */}
        <div>
          <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">
            Tournament standing or rank *
          </label>
          <input
            type="text"
            placeholder="e.g. 1st Place (Cup Winner), 2nd in League..."
            value={standingOrPosition}
            onChange={(e) => setStandingOrPosition(e.target.value)}
            className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm focus:outline-emerald-600 focus:bg-white transition text-slate-900 font-medium"
            required
          />
          <span className="text-[10px] text-slate-400 mt-1 block">Specifies the team standing during/after this match.</span>
        </div>

      </div>

      {/* Type-Specific fields block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {formType === 'past' ? (
          <>
            {/* Result Scores fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Kibagare Goals</label>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={scoreKibagare}
                  onChange={(e) => setScoreKibagare(e.target.value !== '' ? Number(e.target.value) : '')}
                  className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm text-center font-bold focus:outline-emerald-600 focus:bg-white transition text-slate-900"
                />
              </div>
              <div>
                <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Opponent Goals</label>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={scoreOpponent}
                  onChange={(e) => setScoreOpponent(e.target.value !== '' ? Number(e.target.value) : '')}
                  className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm text-center font-bold focus:outline-emerald-600 focus:bg-white transition text-slate-900"
                />
              </div>
            </div>

            {/* Past match venue */}
            <div>
              <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Venue</label>
              <input
                type="text"
                placeholder="e.g. Kibagare Community Ground"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm focus:outline-emerald-600 focus:bg-white transition text-slate-900"
              />
            </div>
          </>
        ) : (
          /* Upcoming Match Venue */
          <div className="md:col-span-2">
            <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Scheduled Venue *</label>
            <input
              type="text"
              placeholder="e.g. Kibagare Community Ground, Gigiri School, etc."
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm focus:outline-emerald-600 focus:bg-white transition text-slate-900"
              required
            />
          </div>
        )}
      </div>

      {/* Advanced Optional fields divider */}
      <div className="border-t border-slate-100 pt-5 space-y-4">
        <div className="flex items-center gap-1.5 text-slate-400">
          <Info size={14} />
          <span className="text-[10px] font-black uppercase tracking-wider">Advanced Optional Attachments</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Opponent Logo Monogram */}
          <div>
            <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Opponent Logo Monogram</label>
            <input
              type="text"
              placeholder="e.g. WYA, LU (Max 3 Characters)"
              maxLength={3}
              value={logoOpponent}
              onChange={(e) => setLogoOpponent(e.target.value.toUpperCase())}
              className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm uppercase font-mono focus:outline-emerald-600 focus:bg-white transition text-slate-900"
            />
          </div>

          {/* Action Photo Backdrop */}
          <div>
            <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Action Photo URL</label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/... (Image URL)"
              value={matchImage}
              onChange={(e) => setMatchImage(e.target.value)}
              className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm focus:outline-emerald-600 focus:bg-white transition text-slate-900 text-xs"
            />
          </div>

          {/* Highlights Replayable Video */}
          <div>
            <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Action Highlights Video MP4</label>
            <input
              type="url"
              placeholder="https://example.com/match-video.mp4"
              value={matchVideoUrl}
              onChange={(e) => setMatchVideoUrl(e.target.value)}
              className="w-full bg-slate-50 border border-slate-250 p-3 rounded-xl text-sm focus:outline-emerald-600 focus:bg-white transition text-slate-900 text-xs"
            />
          </div>
        </div>

        {/* Highlights summary text area */}
        {formType === 'past' && (
          <div>
            <label className="text-xs font-black text-slate-500 uppercase block mb-1.5">Match Highlights / Summary Notes</label>
            <textarea
              rows={3}
              placeholder="Describe the match turning point, goalscorers, penalty shootouts, and exceptional young talents..."
              value={highlights}
              onChange={(e) => setHighlights(e.target.value)}
              className="w-full bg-slate-50 border border-slate-250 p-3.5 rounded-xl text-sm focus:outline-emerald-600 focus:bg-white transition text-slate-900"
            />
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3.5 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl shadow-md transition cursor-pointer"
        >
          {editingMatchId ? 'Update Match Specs' : 'Publish to Live Database'}
        </button>
      </div>
    </form>
  );
}
