/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin } from 'lucide-react';
import { CLUB_STATS, RECENT_NEWS } from '../../data';

export default function AboutSection() {
  return (
    <section className="space-y-16" id="about">
      {/* 1. About Us Core Presentation */}
      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-lg p-6 sm:p-10 flex flex-col lg:flex-row gap-10 items-center">
        
        {/* Left column Text */}
        <div className="flex-1 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-100 text-emerald-800 text-xs px-2.5 py-1 rounded-full font-bold">ESTABLISHED 2018</span>
              <span className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
                <MapPin size={10} /> Nairobi, Kenya
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight leading-tight">
              📖 Our Story & Legacy
            </h2>
          </div>

          <div className="text-slate-600 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              <strong className="text-emerald-700 font-bold">Kibagare Slums Football Club</strong> was founded with a single, burning vision: 
              to give energetic children and teenagers from the Kibagare neighborhood a structured platform to develop character, safety, and healthy expression through soccer.
            </p>
            <p>
              Kibagare is one of Nairobi's dense informal settlements, where children face intense barriers: lack of safe play areas, financial strain, and minimal educational resources. We believe that athletic talent is and always will be equally distributed—even if opportunities are not. 
            </p>
            <p>
              Today, with over 30 active boys and girls receiving professional athletic guidelines, nutritional assistance, and mentoring, we strive to build future champions—both on and off the soccer field.
            </p>
          </div>

          {/* Value points */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div className="flex items-start gap-3 bg-slate-50/50 p-4 rounded-2xl border border-slate-200/40">
              <span className="bg-emerald-100 text-emerald-700 p-2 rounded-xl mt-1 select-none">💖</span>
              <div>
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wide">Pioneering Hope</h4>
                <p className="text-slate-500 text-[11px] mt-0.5">Empowering dreams beyond slums borders.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-slate-50/50 p-4 rounded-2xl border border-slate-200/40">
              <span className="bg-blue-100 text-blue-700 p-2 rounded-xl mt-1 select-none">🛡️</span>
              <div>
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wide">Safe Circles</h4>
                <p className="text-slate-500 text-[11px] mt-0.5">Healthy physical safety, discipline & mentor guidance.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 bg-slate-50/50 p-4 rounded-2xl border border-slate-200/40">
              <span className="bg-rose-100 text-rose-700 p-2 rounded-xl mt-1 select-none">🤝</span>
              <div>
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wide">Equal Respect</h4>
                <p className="text-slate-500 text-[11px] mt-0.5">Dual-gender divisions to establish parity.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column Stats widget */}
        <div className="w-full lg:w-80 bg-gradient-to-b from-slate-900 to-slate-950 text-slate-100 rounded-3xl p-6 border border-slate-850 shadow-xl self-stretch flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-emerald-400">Club Impact At-a-Glance</h3>
            <p className="text-xs text-slate-400">Our humble numbers speaking of dedication and support since launching in Kibagare.</p>
          </div>

          <div className="space-y-5 my-6">
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
              <span className="text-xs text-slate-400 font-medium">Club Launched</span>
              <span className="text-base font-black text-white">{CLUB_STATS.foundedYear}</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
              <span className="text-xs text-slate-400 font-medium">Boys Squad Size</span>
              <span className="text-base font-black text-blue-400">{CLUB_STATS.totalBoys} Players</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
              <span className="text-xs text-slate-400 font-medium">Girls Squad Size</span>
              <span className="text-base font-black text-rose-400">{CLUB_STATS.totalGirls} Players</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
              <span className="text-xs text-slate-400 font-medium">Matches Played (2026)</span>
              <span className="text-base font-black text-amber-400">{CLUB_STATS.matchesThisYear} Games</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
              <span className="text-xs text-slate-400 font-medium font-bold flex items-center gap-1">
                🏆 Local Championships
              </span>
              <span className="text-base font-black text-yellow-300">{CLUB_STATS.trophies} Titles</span>
            </div>
            <div className="flex items-center justify-between pb-1">
              <span className="text-xs text-slate-400 font-medium">Nutritional Meals Served</span>
              <span className="text-base font-black text-emerald-400">{CLUB_STATS.mealsProvided} Meals</span>
            </div>
          </div>

          <div className="bg-emerald-950/80 p-3 rounded-2xl border border-emerald-900/50 text-center">
            <span className="text-[10px] text-emerald-400 font-black uppercase tracking-wider block">100% Community Volunteered</span>
          </div>
        </div>
      </div>

      {/* 2. RECENT NEWS SECTION */}
      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-black text-slate-800 flex items-center gap-2">
            📢 Latest Club Announcements & Match Feeds
          </h3>
          <p className="text-slate-500 font-medium text-xs mt-1">What is happening locally inside Kibagare Slums Football Club</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RECENT_NEWS.map((news) => (
            <div key={news.id} className="bg-white rounded-2xl border border-slate-200/50 p-5 shadow-sm space-y-3 hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded border border-slate-200">
                  {news.category}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">{news.date}</span>
              </div>
              <h4 className="font-extrabold text-slate-900 text-base leading-snug">{news.title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed">{news.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. CLUB SQUAD DIVISIONS & COACHING ARCHITECTURE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        
        {/* Core Philosophy & Training Pillar Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-lg space-y-6 lg:col-span-2">
          <div className="space-y-2">
            <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full uppercase tracking-wider">
              DEVELOPMENT & TRAINING REGIMEN
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
              ⚽ How We Guide Future Leaders
            </h3>
            <p className="text-slate-500 text-xs sm:text-sm">
              Our training program extends beyond basic soccer drills. We emphasize cognitive athletic decision-making, physical resilience, team synergy, and strict sportsmanship guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            {/* Athletic Training Block */}
            <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-100 space-y-3.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-lg">
                ⚽
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-slate-900 text-sm">Rigorous Tactical Drills</h4>
                <p className="text-slate-500 text-xs leading-normal">
                  Our squads drill three times a week at local communal fields, polishing short-passing accuracy, spatial control, and transition maneuvers.
                </p>
              </div>
            </div>

            {/* Academic Growth Block */}
            <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-100 space-y-3.5">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-lg">
                📚
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-slate-900 text-sm">No Play Without Study</h4>
                <p className="text-slate-500 text-xs leading-normal">
                  Academic performance is closely monitored. We collaborate with guardians and local teachers to assist children in their homework post-training.
                </p>
              </div>
            </div>

            {/* Health & Nutrition Block */}
            <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-100 space-y-3.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-lg">
                🍲
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-slate-900 text-sm">Post-Match Nutrition</h4>
                <p className="text-slate-500 text-xs leading-normal">
                  Proper physical recovery is essential. We provide hot nutritious meals immediately following matches to ensure structural physical health.
                </p>
              </div>
            </div>

            {/* Mental Well-being Block */}
            <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-100 space-y-3.5">
              <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center font-bold text-lg">
                🤝
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-slate-900 text-sm">Personal Mentorship Circles</h4>
                <p className="text-slate-500 text-xs leading-normal">
                  Dedicated coaches lead small weekly discussions on respect, gender equity, personal hygiene, and long-term career aspirations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Coaches / Mentors Lineup Card */}
        <div className="bg-slate-900 text-slate-100 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[9px] font-black uppercase text-emerald-400 tracking-widest block">CLUB LEADERSHIP & STAFF</span>
              <h3 className="font-extrabold text-lg tracking-tight text-white">Meet Our Mentors & Coaches</h3>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Kibagare FC is built on the endless energy of dedicated volunteer leaders, who donate their time and resources to guide Nairobi’s most talented youth.
            </p>
          </div>

          <div className="space-y-4 divide-y divide-slate-800/80">
            {/* Juma Profile */}
            <div className="flex gap-4.5 pt-4 first:pt-0 border-none">
              <div className="w-11 h-11 rounded-2xl bg-emerald-950 border border-emerald-800 flex items-center justify-center text-sm font-black shrink-0 shadow-inner">
                🙋🏾‍♂️
              </div>
              <div className="space-y-0.5">
                <h4 className="font-black text-xs sm:text-sm text-white">Juma - Head Men's Coach</h4>
                <p className="text-[10px] text-emerald-400 font-extrabold uppercase tracking-wide">FOUNDING SPORTS DIRECTOR</p>
                <p className="text-slate-400 text-[11px] leading-normal pt-1">
                  Leads tactically focused defensive drilling and coordinates matches, bringing structure to Kibagare community youths.
                </p>
              </div>
            </div>

            {/* Amina Profile */}
            <div className="flex gap-4.5 pt-4">
              <div className="w-11 h-11 rounded-2xl bg-rose-950 border border-rose-900 flex items-center justify-center text-sm font-black shrink-0 shadow-inner">
                🙋🏾‍♀️
              </div>
              <div className="space-y-0.5">
                <h4 className="font-black text-xs sm:text-sm text-white">Amina - Girls Squad Director</h4>
                <p className="text-[10px] text-rose-400 font-extrabold uppercase tracking-wide">DEVELOPMENT PROGRAM LEAD</p>
                <p className="text-slate-400 text-[11px] leading-normal pt-1">
                  Empowers girls divisional squad players with elite strategy, educational scholarships, and hygiene mentorship programs.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-850 p-4 rounded-2xl border border-slate-805/70 text-center">
            <span className="text-[10px] text-slate-400 font-bold block leading-relaxed">
              Do you want to volunteer or support our squads on the field? Visit our <span className="text-yellow-400 underline font-bold whitespace-nowrap">Member Portal</span>.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
