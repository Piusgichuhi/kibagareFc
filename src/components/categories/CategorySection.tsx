/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Calendar, Users, Trophy, Flame, ChevronRight, Heart, HeartHandshake } from 'lucide-react';
import { PLAYERS } from '../../data';

interface CategorySectionProps {
  onSelectCategoryFilter: (category: 'boys' | 'girls') => void;
}

export default function CategorySection({ onSelectCategoryFilter }: CategorySectionProps) {
  const [activeTab, setActiveTab] = useState<'girls' | 'boys'>('girls');

  const girlsPlayers = PLAYERS.filter((p) => p.category === 'girls');
  const boysPlayers = PLAYERS.filter((p) => p.category === 'boys');

  return (
    <section className="space-y-8" id="categories">
      {/* Title */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded-full font-bold">ORGANIZED DIVISIONS</span>
        </div>
        <h2 className="text-3xl font-black text-slate-800 tracking-tight">
          ⚽ Club Categories
        </h2>
        <p className="text-slate-500 font-medium text-sm mt-1">
          Explore our thriving squads, specific sports schedules, and community development stories
        </p>
      </div>

      {/* Grid of the two core categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* GIRLS CATEGORY CARD */}
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-lg overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:border-pink-200 group">
          <div>
            {/* Visual Header */}
            <div className="relative h-60 bg-gradient-to-r from-pink-400 via-rose-400 to-rose-300 flex items-center justify-center text-7xl select-none text-white/90 overflow-hidden">
              <div className="absolute inset-0 bg-slate-950/20" />
              <span className="z-10 group-hover:scale-110 transition duration-300">👩🏾‍🤝‍👩🏼 Sisters of Kibagare</span>
              {/* Overlay Stat badge */}
              <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-rose-700 text-xs font-bold px-3 py-1 rounded-full border border-rose-100 flex items-center gap-1 shadow-sm">
                <Heart size={12} className="fill-current" />
                {girlsPlayers.length} Core Players
              </span>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2">
                  <span className="text-rose-500">🌸</span> Girls Football Category
                </h3>
                <span className="text-xs font-bold bg-pink-50 text-pink-700 px-2.5 py-1 rounded-full border border-pink-100">
                  U-15, U-18 SQUAD
                </span>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                Founded to promote gender equality and empower young girls in Kibagare slums through competitive football. 
                Our senior U-18 Girls recently made the community proud by clinching the regional grassroots tournament trophy!
              </p>

              {/* Training details */}
              <div className="bg-pink-50/50 rounded-2xl p-4 border border-pink-100/50 space-y-2 text-xs">
                <h4 className="font-extrabold text-rose-700 uppercase tracking-wider flex items-center gap-1.5 text-[10px]">
                  <Calendar size={12} />
                  Training Schedule & Pitch Location
                </h4>
                <p className="text-slate-700 font-medium">
                  <strong>Days:</strong> Every Tuesday & Thursday (4:00 PM - 6:00 PM)
                </p>
                <p className="text-slate-700 font-medium">
                  <strong>Focus:</strong> Positional strategy, chemistry, fitness & leadership circles.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="text-[10px] font-black uppercase text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">U-15</span>
              <span className="text-[10px] font-black uppercase text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">U-18</span>
            </div>
            <button
              onClick={() => onSelectCategoryFilter('girls')}
              className="inline-flex items-center gap-1 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition shadow-md shadow-rose-950/10 active:scale-95 cursor-pointer"
            >
              <span>View Girls Roster</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* BOYS CATEGORY CARD */}
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-lg overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:border-blue-200 group">
          <div>
            {/* Visual Header */}
            <div className="relative h-60 bg-gradient-to-r from-blue-400 via-indigo-400 to-sky-300 flex items-center justify-center text-7xl select-none text-white/90 overflow-hidden">
              <div className="absolute inset-0 bg-slate-950/20" />
              <span className="z-10 group-hover:scale-110 transition duration-300">👦🏾‍🤝‍🧑🏼 Stars of Kibagare</span>
              {/* Overlay Stat badge */}
              <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-blue-700 text-xs font-bold px-3 py-1 rounded-full border border-blue-100 flex items-center gap-1 shadow-sm">
                <Flame size={12} className="fill-current" />
                {boysPlayers.length} Core Players
              </span>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2">
                  <span className="text-blue-500">⚡</span> Boys Football Category
                </h3>
                <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full border border-blue-100">
                  U-15, U-18, U-20
                </span>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                Nurturing boys' raw competitive spirit with a focus on teamwork, positive male role models, 
                and educational excellence. We match pitch sessions with life skills seminars to build productive community members.
              </p>

              {/* Training details */}
              <div className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100/50 space-y-2 text-xs">
                <h4 className="font-extrabold text-blue-700 uppercase tracking-wider flex items-center gap-1.5 text-[10px]">
                  <Calendar size={12} />
                  Training Schedule & Pitch Location
                </h4>
                <p className="text-slate-700 font-medium">
                  <strong>Days:</strong> Every Monday, Wednesday & Friday (4:00 PM - 6:00 PM)
                </p>
                <p className="text-slate-700 font-medium">
                  <strong>Focus:</strong> Endurance training, ball control, tactical defense & leadership talks.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <div className="flex gap-1.5">
              <span className="text-[10px] font-black uppercase text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">U-15</span>
              <span className="text-[10px] font-black uppercase text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">U-18</span>
              <span className="text-[10px] font-black uppercase text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">U-20</span>
            </div>
            <button
              onClick={() => onSelectCategoryFilter('boys')}
              className="inline-flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition shadow-md shadow-blue-950/10 active:scale-95 cursor-pointer"
            >
              <span>View Boys Roster</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

      </div>

      {/* Community Empowerment Quote banner */}
      <div className="bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-700 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center gap-6 shadow-md border border-emerald-400">
        <div className="bg-white/20 p-4 rounded-2xl text-4xl select-none">
          🤝🏾
        </div>
        <div className="space-y-1 select-none text-center md:text-left">
          <h4 className="text-lg font-bold flex items-center justify-center md:justify-start gap-1">
            <Sparkles size={16} />
            Inclusive Community Sports Development
          </h4>
          <p className="text-xs text-white/80 max-w-2xl leading-relaxed">
            By running both boys and girls squads parallel, we build safe spaces where children learn respect, cooperation, and equal dignity. We believe sports holds the ultimate unifying key to uplift and transform Kibagare's future stars.
          </p>
        </div>
      </div>
    </section>
  );
}
