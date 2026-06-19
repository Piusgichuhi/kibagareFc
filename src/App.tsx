/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import HeroSlider from './components/home/HeroSlider';
import GalleryGrid from './components/gallery/GalleryGrid';
import CategorySection from './components/categories/CategorySection';
import AboutSection from './components/home/AboutSection';
import AuthSection from './components/auth/AuthSection';
import Footer from './components/layout/Footer';
import MatchHistoryTab from './components/history/MatchHistoryTab';
import UpcomingMatchesWidget from './components/home/UpcomingMatchesWidget';
import { UserSession } from './types';
import { Trophy, ShieldAlert, Sparkles, MapPin, Send, HelpCircle, Heart, Star, Calendar, ArrowUpRight } from 'lucide-react';

export default function App() {
  const [currentTab, setTab] = useState('home');
  const [session, setSession] = useState<UserSession>({
    user: null,
    isLoggedIn: false
  });

  // Persist session locally
  useEffect(() => {
    const saved = localStorage.getItem('kibagare_session');
    if (saved) {
      try {
        setSession(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to parse session state', err);
      }
    }
  }, []);

  const handleLogin = (newSession: UserSession) => {
    setSession(newSession);
    localStorage.setItem('kibagare_session', JSON.stringify(newSession));
    // Redirect newly registered member to their personal dashboard
    setTab('dashboard');
  };

  const handleLogout = () => {
    const cleared = { user: null, isLoggedIn: false };
    setSession(cleared);
    localStorage.removeItem('kibagare_session');
    setTab('home');
  };

  const handleSelectCategoryFilter = (category: 'boys' | 'girls') => {
    setTab('gallery');
    // We can scroll to gallery or let the tab render
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F1F5F9] text-slate-800 font-sans antialiased min-h-screen flex flex-col justify-between selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Dynamic Header Navbar navigation */}
      <Navbar
        currentTab={currentTab}
        setTab={setTab}
        session={session}
        onLogout={handleLogout}
        onOpenAuth={() => setTab('join-auth')}
      />

      {/* Main Container Workspace */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16 flex-grow">
        
        {/* VIEW 1: HOME LANDING PAGE */}
        {currentTab === 'home' && (
          <div className="space-y-12 animate-in fade-in duration-300">
            
            {/* Bento Grid Layout */}
            <div id="bento-grid-dashboard" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-auto">
              
              {/* Card 1: Hero Carousel (Spans 2 cols, 2 rows row-span-2) */}
              <div id="bento-hero" className="md:col-span-2 lg:col-span-2 lg:row-span-2 relative overflow-hidden rounded-3xl bg-slate-950 border border-slate-200/60 shadow-sm flex flex-col justify-between min-h-[440px] md:min-h-[520px] h-full">
                <HeroSlider />
              </div>

              {/* Card 2: Mission & Legacy (Spans 2 cols on desktop/lg, 1 row) */}
              <div id="bento-mission" className="md:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/60 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] sm:text-xs px-3 py-1 rounded-full font-extrabold uppercase tracking-widest">
                      ESTABLISHED 2018
                    </span>
                    <span className="bg-slate-100 text-slate-700 text-[10px] sm:text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1">
                      📍 Nairobi, Kenya
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight mb-3">
                    Our Story & Legacy
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    <strong className="text-emerald-700 font-bold">Kibagare Slums Football Club</strong> is a grass-roots sports program giving children in Nairobi's informal settlements a structured platform to excel, build self-discipline, and access nutrition. We believe athletic talent is equally distributed—even if opportunities are not.
                  </p>
                </div>
                
                <div className="flex items-center justify-between border-t border-slate-150 pt-4 mt-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🤝</span>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Dual Gender Divisions</span>
                  </div>
                  <button 
                    onClick={() => setTab('about')}
                    className="text-xs font-black text-emerald-700 hover:text-emerald-900 underline underline-offset-4 cursor-pointer"
                  >
                    Read full vision &rarr;
                  </button>
                </div>
              </div>

              {/* Card 3: Live Club Impact Stats (Spans 1 col, 1 row) - Dark Theme Accent box */}
              <div id="bento-stats" className="bg-slate-950 text-slate-100 rounded-3xl p-6 border border-slate-800 shadow-sm hover:scale-[1.02] hover:shadow-xl hover:border-slate-700 transition duration-300 flex flex-col justify-between">
                <div>
                  <span className="text-2xl block mb-2">🏆</span>
                  <h4 className="text-xs font-black uppercase tracking-wider text-emerald-400">Club Impact</h4>
                  <p className="text-slate-400 text-[11px] mt-1">Our dynamic numbers within Kibagare community</p>
                </div>

                <div className="space-y-2.5 my-4">
                  <div className="flex justify-between items-center text-xs border-b border-slate-800/60 pb-1.55">
                    <span className="text-slate-400">Local Titles</span>
                    <span className="font-extrabold text-amber-300 flex items-center gap-1.5">
                      <span>3 Championships</span>
                      <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1 py-0.5 rounded flex items-center font-black" title="Latest Tournament Win">
                        <ArrowUpRight size={10} className="stroke-[3.5]" />
                        <span>+1</span>
                      </span>
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-b border-slate-800/60 pb-1.55">
                    <span className="text-slate-400">Active Youth</span>
                    <span className="font-extrabold text-blue-300 flex items-center gap-1.5">
                      <span>30+ Players</span>
                      <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1 py-0.5 rounded flex items-center font-black" title="Youth Enrollment Growth">
                        <ArrowUpRight size={10} className="stroke-[3.5]" />
                        <span>+15%</span>
                      </span>
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Porridge Meals</span>
                    <span className="font-extrabold text-emerald-450 flex items-center gap-1.5">
                      <span>1,200+ Served</span>
                      <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1 py-0.5 rounded flex items-center font-black" title="Nutrition Program Distribution Index">
                        <ArrowUpRight size={10} className="stroke-[3.5]" />
                        <span>+22%</span>
                      </span>
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => setTab('history')}
                  className="w-full bg-slate-900 border border-slate-800 hover:border-emerald-600/50 hover:bg-emerald-700 hover:text-white p-2 rounded-xl text-center text-[10px] font-black uppercase tracking-wider transition-all duration-150 cursor-pointer text-slate-300"
                >
                  View Matches & Standings &rarr;
                </button>
              </div>

              {/* Card 4: Girls Squad Division (Spans 1 col, 1 row) */}
              <div id="bento-girls" className="bg-pink-50/70 rounded-3xl p-6 border border-pink-100 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between group">
                <div>
                  <span className="text-2xl block mb-2">👩🏾‍🤝‍👩🏼</span>
                  <h4 className="text-base font-extrabold text-pink-900">Girls Division</h4>
                  <p className="text-pink-700 text-xs mt-1 leading-relaxed">
                    Empowering Kibagare primary & secondary girls through sportsmanship and active self-esteem support.
                  </p>
                </div>
                <button 
                  onClick={() => handleSelectCategoryFilter('girls')}
                  className="w-full mt-4 bg-pink-600 hover:bg-pink-700 text-white font-extrabold text-xs py-2 px-3 rounded-2xl transition-all duration-150 cursor-pointer text-center"
                >
                  Browse Girls Division &rarr;
                </button>
              </div>

              {/* Card 5: Boys Squad Division (Spans 1 col, 1 row) */}
              <div id="bento-boys" className="bg-blue-50/70 rounded-3xl p-6 border border-blue-150 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between group">
                <div>
                  <span className="text-2xl block mb-2">👦🏾‍🤝‍🧑🏼</span>
                  <h4 className="text-base font-extrabold text-blue-900">Boys Division</h4>
                  <p className="text-blue-700 text-xs mt-1 leading-relaxed">
                    Developing positive local male role models focusing on sportsmanship, soccer tactics & team respect.
                  </p>
                </div>
                <button 
                  onClick={() => handleSelectCategoryFilter('boys')}
                  className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2 px-3 rounded-2xl transition-all duration-150 cursor-pointer text-center"
                >
                  Browse Boys Division &rarr;
                </button>
              </div>

              {/* Card 6: Quick Highlights & Program (Spans 2 cols, 1 row) */}
              <div id="bento-program" className="md:col-span-2 bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-3xl bg-amber-50 p-3 rounded-2xl border border-amber-100">🍲</div>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-sm">Nutritional porridge program</h4>
                    <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                      Serving healthy meals after weekends practices to support physically thriving youngsters. It is safe, hearty, and highly motivational!
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 border-t border-slate-100 pt-4">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">Weekly Sessions</span>
                    <span className="text-xs font-extrabold text-slate-700">Saturday & Sunday</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">Guidance Center</span>
                    <span className="text-xs font-extrabold text-slate-700">Kibagare Community Ground</span>
                  </div>
                </div>
              </div>

              {/* Card 7: Coach & Roster Highlight (Spans 1 col, 1 row) */}
              <div id="bento-coach-highlight" className="bg-white rounded-3xl p-5 border border-slate-200/60 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between">
                <div className="flex gap-3 items-center">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
                    <span className="text-lg">🏃🏾</span>
                  </div>
                  <div>
                    <h5 className="text-xs font-black text-slate-900 leading-none">Roster & Squad</h5>
                    <p className="text-[10px] text-slate-500 font-medium tracking-wide">30+ LOCAL HEROES</p>
                  </div>
                </div>
                
                <p className="text-slate-600 text-xs my-3 leading-relaxed">
                  Browse profile details, dynamic stats, save sheets, and quotes from our talented youngsters.
                </p>

                <button 
                  onClick={() => setTab('gallery')}
                  className="w-full bg-slate-100 hover:bg-slate-200 hover:text-slate-900 text-slate-700 font-extrabold text-[11px] py-1.5 rounded-xl transition duration-150 cursor-pointer"
                >
                  View Team Roster
                </button>
              </div>

              {/* Card 8: Upcoming Matches Dashboard Widget (Spans 2 cols, 1 row) */}
              <UpcomingMatchesWidget onNavigateToHistory={() => setTab('history')} />

            </div>

            {/* Shared Story & Guestbook Support Board / Announcement feed (as stylized Bento cards) */}
            <div className="pt-4">
              <AboutSection />
            </div>

          </div>
        )}

        {/* VIEW 2: ROSTER & SQUAD GALLERY */}
        {currentTab === 'history' && (
          <div className="animate-in fade-in duration-200">
            <MatchHistoryTab 
              session={session} 
              onNavigateToPortal={() => setTab('join-auth')} 
            />
          </div>
        )}

        {currentTab === 'gallery' && (
          <div className="animate-in fade-in duration-200">
            <GalleryGrid />
          </div>
        )}

        {/* VIEW 3: CATEGORIES DETAIL */}
        {currentTab === 'categories' && (
          <div className="animate-in fade-in duration-200">
            <CategorySection onSelectCategoryFilter={handleSelectCategoryFilter} />
          </div>
        )}

        {/* VIEW 4: STORY & IMPACT STANDALONE */}
        {currentTab === 'about' && (
          <div className="animate-in fade-in duration-250">
            <AboutSection />
          </div>
        )}

        {/* VIEW 5: JOIN & MEMBERSHIP AUTH MODAL */}
        {currentTab === 'join-auth' && (
          <div className="animate-in fade-in duration-200 pt-4">
            <AuthSection
              session={session}
              onLogin={handleLogin}
              onLogout={handleLogout}
            />
          </div>
        )}

        {/* VIEW 6: MEMBERSHIP DASHBOARD */}
        {currentTab === 'dashboard' && (
          <div className="animate-in fade-in duration-200 pt-4">
            <AuthSection
              session={session}
              onLogin={handleLogin}
              onLogout={handleLogout}
            />
          </div>
        )}

      </main>

      {/* Shared Footer block */}
      <Footer
        setTab={setTab}
        onOpenAuth={() => setTab('join-auth')}
      />

    </div>
  );
}
