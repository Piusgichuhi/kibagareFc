/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, Star, Trophy, Users, Heart, Camera, Video, Play, Compass, 
  MapPin, Eye, Film, Tv, Smile, Maximize2, Sparkles, Volume2, VolumeX, X 
} from 'lucide-react';
import { PLAYERS, COACHES } from '../../data';
import { Player, Coach } from '../../types';
import LoadingSpinner from '../ui/LoadingSpinner';
import {
  GroundImage,
  GroundVideo,
  FunImage,
  CartoonImage,
  GROUND_IMAGES,
  GROUND_VIDEOS,
  FUN_IMAGES,
  CARTOON_IMAGES
} from './galleryData';

export default function GalleryGrid() {
  // Navigation tabs: roster = Meet Teammates, grounds = See the Grounds, videos = Ground Videos, fun = Smiles Wall, cartoons = Cartoon Fan-Art
  const [activeTab, setActiveTab] = useState<'roster' | 'grounds' | 'videos' | 'fun' | 'cartoons'>('roster');

  // Ground Filters
  const [filter, setFilter] = useState<'all' | 'coaches' | 'boys' | 'girls'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selected detail drawers
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [selectedGroundImage, setSelectedGroundImage] = useState<GroundImage | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<GroundVideo | null>(null);

  // Video State
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Local Likes store persistent on browser
  const [likesState, setLikesState] = useState<Record<string, number>>({});

  // Loading spinner state
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 550);
    return () => clearTimeout(timer);
  }, [activeTab]);

  useEffect(() => {
    const saved = localStorage.getItem('kibagare_gallery_likes');
    if (saved) {
      try {
        setLikesState(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to parse gallery likes', err);
      }
    } else {
      const initial: Record<string, number> = {};
      FUN_IMAGES.forEach(item => {
        initial[item.id] = item.initialLikes;
      });
      CARTOON_IMAGES.forEach(item => {
        initial[item.id] = item.initialLikes;
      });
      setLikesState(initial);
      localStorage.setItem('kibagare_gallery_likes', JSON.stringify(initial));
    }
  }, []);

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const currentVal = likesState[id] || 0;
    const updated = {
      ...likesState,
      [id]: currentVal + 1
    };
    setLikesState(updated);
    localStorage.setItem('kibagare_gallery_likes', JSON.stringify(updated));
  };

  // Filter roster
  const filteredPlayers = PLAYERS.filter((player) => {
    const matchesSearch = player.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          player.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filter === 'all' || 
                            (filter === 'boys' && player.category === 'boys') || 
                            (filter === 'girls' && player.category === 'girls');
    return matchesSearch && matchesCategory;
  });

  const filteredCoaches = COACHES.filter((coach) => {
    const matchesSearch = coach.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          coach.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filter === 'all' || filter === 'coaches';
    return matchesSearch && matchesCategory;
  });

  const totalResults = (filter === 'coaches' ? 0 : filteredPlayers.length) + 
                       (filter === 'boys' || filter === 'girls' ? 0 : filteredCoaches.length);

  return (
    <section className="space-y-10" id="gallery">
      {/* 1. PRIMARY MULTIMEDIA SUB-NAVBAR CONTROL */}
      <div className="bg-white border border-slate-200/70 shadow-sm rounded-3xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-700">
            <Compass className="animate-spin-slow" size={24} />
          </span>
          <div>
            <h3 className="text-sm uppercase font-black tracking-wider text-slate-800">
              Interactive Media Center
            </h3>
            <p className="text-[11px] text-slate-500 font-bold">
              Select category below to explore players, field maps, drone videos, and team smiles
            </p>
          </div>
        </div>

        {/* Major Media Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl w-full md:w-auto">
          <button
            onClick={() => setActiveTab('roster')}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold tracking-tight transition-all cursor-pointer ${
              activeTab === 'roster'
                ? 'bg-slate-900 border border-slate-950 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users size={14} />
            <span>Teammate Roster & Coaches</span>
          </button>
          
          <button
            onClick={() => setActiveTab('grounds')}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold tracking-tight transition-all cursor-pointer ${
              activeTab === 'grounds'
                ? 'bg-slate-900 border border-slate-950 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Camera size={14} />
            <span>🏟️ Ground & Pitch</span>
          </button>

          <button
            onClick={() => setActiveTab('videos')}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold tracking-tight transition-all cursor-pointer ${
              activeTab === 'videos'
                ? 'bg-slate-900 border border-slate-950 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Video size={14} />
            <span>🎥 Videos & Reels</span>
          </button>

          <button
            onClick={() => setActiveTab('fun')}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold tracking-tight transition-all cursor-pointer ${
              activeTab === 'fun'
                ? 'bg-slate-900 border border-slate-950 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Smile size={14} />
            <span>☀️ Fun & Smiles</span>
          </button>

          <button
            onClick={() => setActiveTab('cartoons')}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold tracking-tight transition-all cursor-pointer ${
              activeTab === 'cartoons'
                ? 'bg-slate-900 border border-slate-950 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles size={14} className="text-yellow-500 fill-yellow-500 animate-pulse" />
            <span>🎨 Cartoon Fanart</span>
          </button>
        </div>
      </div>

      {/* RENDER ACTIVE TAB WITH LOADING SPINNER ENVELOPE */}
      {isLoading ? (
        <div className="bg-white border border-slate-100 rounded-3xl p-10 min-h-[350px] flex items-center justify-center shadow-xs">
          <LoadingSpinner 
            message={
              activeTab === 'roster' 
                ? "Assembling player profiles & scout rosters..." 
                : activeTab === 'grounds'
                  ? "Loading custom satellite pitch imagery..."
                  : activeTab === 'videos'
                    ? "Buffering high-definition video reels..."
                    : activeTab === 'cartoons'
                      ? "Rendering colorful cartoon fan-art illustrations..."
                      : "Fetching community smiles & support updates..."
            } 
          />
        </div>
      ) : (
        <>
          {/* RENDER VIEW 1: SQUAD & TEAMMATE ROSTER */}
          {activeTab === 'roster' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-emerald-100 text-emerald-800 text-[10px] sm:text-xs px-2.5 py-1 rounded-full font-bold">LIVE ROSTER & DIRECTORY</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
                ⚡ Squad Members
              </h2>
              <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
                Meet the energetic stars, captains, and technical trainers of Kibagare Slums FC
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 border border-slate-200/50 p-1.5 rounded-2xl shadow-2xs">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
                  filter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                All ({PLAYERS.length + COACHES.length})
              </button>
              <button
                onClick={() => setFilter('coaches')}
                className={`px-3 py-1.5 rounded-xl text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
                  filter === 'coaches' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Coaching Staff ({COACHES.length})
              </button>
              <button
                onClick={() => setFilter('boys')}
                className={`px-3 py-1.5 rounded-xl text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
                  filter === 'boys' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Boys Squad ({PLAYERS.filter(p => p.category === 'boys').length})
              </button>
              <button
                onClick={() => setFilter('girls')}
                className={`px-3 py-1.5 rounded-xl text-[10px] sm:text-xs font-black transition-all cursor-pointer ${
                  filter === 'girls' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Girls Squad ({PLAYERS.filter(p => p.category === 'girls').length})
              </button>
            </div>
          </div>

          <div className="relative">
            <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search by teammate name, tactical position, or mentorship role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-xs sm:text-sm text-slate-800 transition"
            />
          </div>

          {totalResults === 0 ? (
            <div className="bg-white border border-slate-200/50 rounded-3xl p-12 text-center max-w-sm mx-auto">
              <div className="text-4xl mb-2">🧐</div>
              <h4 className="font-extrabold text-slate-800 text-sm">No Teammate Match Found</h4>
              <p className="text-xs text-slate-500 mt-1">Try clarifying your keywords or switching your squadron category filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              
              {/* RENDER COACHES */}
              {filter !== 'boys' && filter !== 'girls' && filteredCoaches.map((coach) => (
                <div
                  key={coach.id}
                  className="group bg-white rounded-3xl border border-slate-200/60 shadow-md overflow-hidden flex flex-col justify-between transition-all duration-300 hover:translate-y-[-6px] hover:shadow-xl hover:border-emerald-200"
                >
                  <div>
                    <div className="relative h-56 bg-slate-100 overflow-hidden">
                      <img
                        src={coach.image}
                        alt={coach.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-xs text-yellow-400 text-[9px] uppercase font-black tracking-widest px-2.5 py-1 rounded-full border border-yellow-500/30 flex items-center gap-1">
                        <Star size={10} className="fill-current" />
                        COACHING STAFF
                      </span>
                    </div>

                    <div className="p-4 space-y-1.5">
                      <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center justify-between">
                        <span>{coach.name}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-slate-600">
                          {coach.experience}
                        </span>
                      </h3>
                      <p className="text-emerald-700 font-extrabold text-xs uppercase tracking-tight flex items-center gap-1">
                        <span>⚽ {coach.role}</span>
                      </p>
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 pt-1.5 border-t border-slate-100">
                        {coach.bio}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-50/50 border-t border-slate-100/50 flex flex-wrap gap-1.5">
                    <span className="text-[9px] font-black uppercase text-emerald-805 bg-emerald-100/75 border border-emerald-200/40 px-2.5 py-1 rounded-full">
                      Pillar: {coach.specialty}
                    </span>
                  </div>
                </div>
              ))}

              {/* RENDER PLAYERS */}
              {filter !== 'coaches' && filteredPlayers.map((player) => {
                const isCaptain = player.role.includes('Captain');
                return (
                  <div
                    key={player.id}
                    onClick={() => setSelectedPlayer(player)}
                    className={`group bg-white rounded-3xl border border-slate-200/60 shadow-md overflow-hidden flex flex-col justify-between transition-all duration-300 hover:translate-y-[-6px] hover:shadow-xl cursor-pointer ${
                      player.category === 'girls' ? 'hover:border-rose-200' : 'hover:border-blue-200'
                    }`}
                  >
                    <div>
                      <div className={`relative h-48 flex items-center justify-center text-7xl text-white select-none ${
                        player.category === 'girls'
                          ? 'bg-gradient-to-br from-pink-300 to-rose-400'
                          : 'bg-gradient-to-br from-blue-300 to-indigo-400'
                      }`}>
                      <span className="group-hover:scale-110 transition duration-300">{player.emoji}</span>
                      
                      {player.jerseyNumber && (
                        <span className="absolute bottom-3 right-3 text-white/95 bg-black/40 backdrop-blur-xs font-mono text-[10px] font-black px-2 py-0.5 rounded border border-white/20">
                          Jersey #{player.jerseyNumber}
                        </span>
                      )}

                      {isCaptain && (
                        <span className="absolute top-3 left-3 bg-amber-500 text-slate-950 text-[9px] font-black tracking-widest px-2.5 py-1 rounded-full border border-amber-300/50 flex items-center gap-1 shadow-sm uppercase animate-pulse">
                          <Trophy size={9} />
                          CAPTAIN
                        </span>
                      )}
                      </div>

                      <div className="p-4 space-y-1">
                        <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center justify-between">
                          <span>{player.name}</span>
                          <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                            player.category === 'girls'
                              ? 'bg-rose-50 text-rose-700 border border-rose-100'
                              : 'bg-blue-50 text-blue-700 border border-blue-100'
                          }`}>
                            {player.ageGroup}
                          </span>
                        </h3>
                        <p className="text-slate-600 text-xs font-bold flex items-center gap-1">
                          <span>🏃🏼 {player.role}</span>
                        </p>
                        {player.quote && (
                          <p className="text-slate-400 text-[10px] font-medium italic line-clamp-2 pt-2 border-t border-slate-100">
                            "{player.quote}"
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-500">
                      <div className="flex items-center gap-1">
                        <Users size={12} className="text-emerald-600" />
                        <span>{player.stats?.matchesPlayed} played</span>
                      </div>
                      {player.stats?.goals !== undefined && (
                        <div className="text-slate-700 font-extrabold">
                          ⚽ {player.stats.goals} goals
                        </div>
                      )}
                      {player.stats?.saves !== undefined && (
                        <div className="text-slate-700 font-extrabold">
                          🧤 {player.stats.saves} saves
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* RENDER VIEW 2: FOOTBALL GROUND & PITCH */}
      {activeTab === 'grounds' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2.5 py-1 rounded-full font-black">PITCH GEOGRAPHY</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
              🏟️ The Football Ground & Pitches
            </h2>
            <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
              Explore the communal physical training environment where our youth practice and build their futures
            </p>
          </div>

          {/* Large Hero Card featuring precise field */}
          <div className="bg-white rounded-3xl border border-slate-200/75 overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-0">
            <div className="lg:col-span-7 relative bg-slate-900 group min-h-[300px] lg:min-h-[440px] overflow-hidden">
              <img 
                src="/src/assets/images/kibagare_field_action_1781642225166.jpg" 
                alt="Kibagare main pitch ground"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              
              <div className="absolute bottom-5 left-5 right-5 text-white space-y-1.5">
                <span className="px-2.5 py-1 rounded-full bg-emerald-600 border border-emerald-400/30 font-black text-[9px] uppercase tracking-wider text-white inline-block">
                  HOME ARENA & CENTRAL HUB
                </span>
                <h3 className="text-xl lg:text-2xl font-black leading-tight">The Legendary Kibagare Valley Pitch</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1.5 text-xs text-slate-300 font-medium font-mono">
                  <span className="flex items-center gap-1">📍 Nairobi Slums Sector C</span>
                  <span>📐 100m x 64m</span>
                  <span>🛡️ Dirt / Soil Area</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-slate-950 text-slate-100">
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">GROUND ENVIRONMENT</span>
                  <h3 className="text-lg font-extrabold text-white">How We Maintain Our Playing Field</h3>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Despite being surrounded by severe housing constraints and informal block setups, the Kibagare Valley pitch stands proud as an oasis for 300+ children.
                </p>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Generous neighborhood volunteers and youth teammates execute monthly clean sweeps, leveling out stones, repairing soil craters, and manually marking boundaries before matches.
                </p>
              </div>

              <div className="space-y-3.5 border-t border-slate-800/80 pt-5 text-xs">
                <div className="flex items-start gap-2.5">
                  <span className="text-lg">🏃🏼</span>
                  <div>
                    <strong className="text-slate-200 block font-bold text-[11px]">Dual Goalposts setup</strong>
                    <span className="text-slate-400 block text-[10px]">Re-welded standard steel goals with heavy heavy-duty double nets.</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-lg">🌲</span>
                  <div>
                    <strong className="text-slate-200 block font-bold text-[11px]">Valley Elevation Cooling</strong>
                    <span className="text-slate-400 block text-[10px]">Tree-lined border provides high-quality wind protection and visual cooling.</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => {
                  const mainObj = GROUND_IMAGES.find(g => g.id === 'g-img-1') || GROUND_IMAGES[0];
                  setSelectedGroundImage(mainObj);
                }}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 font-black uppercase text-[11px] tracking-wider text-white rounded-xl shadow-md transition-all cursor-pointer text-center"
              >
                Inspect Pitch Details
              </button>
            </div>
          </div>

          {/* Grid of other ground segments */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {GROUND_IMAGES.slice(1).map((item) => (
              <div 
                key={item.id}
                onClick={() => setSelectedGroundImage(item)}
                className="group bg-white rounded-2xl border border-slate-200/50 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-350 cursor-pointer"
              >
                <div className="relative h-44 bg-slate-100 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/90 text-emerald-400 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
                    {item.category}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm tracking-tight leading-snug group-hover:text-emerald-700 transition">
                    {item.title}
                  </h4>
                  <p className="text-slate-500 text-[11px] line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono text-slate-400 font-medium">
                    <span className="flex items-center gap-1">📍 {item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RENDER VIEW 3: MATCH VIDEOS & REELS */}
      {activeTab === 'videos' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2.5 py-1 rounded-full font-black">MATCH CAMERA</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
                🎥 Ground Video Highlights
              </h2>
              <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
                Watch real action clips, drone overflights, and training game moments filmed on the pitch
              </p>
            </div>
            
            <div className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-100/60 p-2.5 rounded-xl font-bold max-w-xs">
              💡 Click any video card to stream real soccer action in our player simulator!
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {GROUND_VIDEOS.map((video) => (
              <div 
                key={video.id}
                onClick={() => {
                  setSelectedVideo(video);
                  setVideoPlaying(true);
                }}
                className="group bg-white rounded-3xl border border-slate-200/50 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer"
              >
                <div className="relative aspect-video bg-slate-950 overflow-hidden flex items-center justify-center">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title} 
                    className="w-full h-full object-cover opacity-75 group-hover:scale-103 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition" />
                  
                  {/* Outer Pulsing play button */}
                  <div className="absolute w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg border border-emerald-400 group-hover:scale-110 active:scale-95 transition-all duration-300">
                    <Play size={24} className="fill-current ml-1" />
                  </div>

                  {/* Badges Overlay */}
                  <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold font-mono px-2 py-0.5 rounded">
                    {video.duration} MIN
                  </span>
                  
                  <span className="absolute top-3 left-3 bg-emerald-950/80 backdrop-blur-xs text-emerald-400 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-emerald-700/30">
                    {video.category}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                    <span>🎬 kibagare community tape</span>
                    <span className="text-emerald-700 font-black">{video.views}</span>
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug group-hover:text-emerald-750 transition">
                    {video.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                    {video.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Notice */}
          <div className="bg-slate-100 border border-slate-200 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">📹</span>
              <div>
                <h4 className="font-extrabold text-slate-800 text-sm">Have recorded clips from our weekend games?</h4>
                <p className="text-xs text-slate-500">Volunteers can submit their tactical videos or photographs to the tech team in the Member Portal.</p>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('roster')} 
              className="px-4 py-2 bg-slate-900 border border-slate-950 text-white hover:bg-slate-800 text-xs font-black transition rounded-xl whitespace-nowrap cursor-pointer"
            >
              Learn More
            </button>
          </div>
        </div>
      )}

      {/* RENDER VIEW 4: SMILES & FUN MOMENTS */}
      {activeTab === 'fun' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-rose-100 text-rose-800 text-[10px] px-2.5 py-1 rounded-full font-black">SUPPORT WALL & LAUGHTER</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
              ☀️ Fun & Community Smiles
            </h2>
            <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
              Soccer brings healthy laughter and confidence. Explore candid snapshots of our children off the battlefield
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {FUN_IMAGES.map((item) => (
              <div 
                key={item.id}
                className="group bg-white rounded-3xl border border-slate-200/50 overflow-hidden shadow-md flex flex-col justify-between hover:shadow-xl transition-all duration-300"
              >
                <div>
                  <div className="relative h-48 bg-slate-100 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                      {item.category}
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <h4 className="font-extrabold text-slate-905 text-sm">{item.title}</h4>
                    <p className="text-slate-500 text-[11px] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </div>

                {/* Bottom interaction action box */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase">Interactive Love</span>
                  <button 
                    onClick={(e) => handleLike(item.id, e)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-700 font-black text-xs rounded-full transition cursor-pointer active:scale-90"
                  >
                    <Heart size={12} className="fill-rose-600 text-rose-650" />
                    <span>{likesState[item.id] || item.initialLikes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Slogans Grid */}
          <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-center text-white space-y-3 shadow-lg max-w-3xl mx-auto">
            <span className="text-2xl block">🌟</span>
            <h3 className="font-black text-lg sm:text-xl">Help Us Preserve Healthy Childhood Smiles</h3>
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              Every single dollar helps buy clean leather football, nutritious sorghum meals, or subsidize high school notebooks. Join our cooperative support network.
            </p>
            <div className="pt-2">
              <span className="inline-block text-[10px] uppercase font-black tracking-widest text-emerald-400 bg-emerald-950 px-4 py-1.5 border border-emerald-900 rounded-full">
                #KIBAGAREFCFAMILY
              </span>
            </div>
          </div>
        </div>
      )}

      {/* RENDER VIEW 5: CARTOON FANART HUB */}
      {activeTab === 'cartoons' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-amber-100 text-amber-800 text-[10px] px-2.5 py-1 rounded-full font-black">CREATIVE FAN-ART GALLERY</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              🎨 Anime & Cartoon Fanart
            </h2>
            <p className="text-slate-500 font-medium text-xs sm:text-sm mt-1">
              Imaginative illustrations celebrating Kibagare football spirit, childlike dreams, and championship victories!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {CARTOON_IMAGES.map((item) => (
              <div 
                key={item.id}
                className="group bg-white rounded-3xl border border-slate-200/50 overflow-hidden shadow-md flex flex-col justify-between hover:shadow-xl hover:border-amber-200 transition-all duration-300"
              >
                <div>
                  <div className="relative h-48 bg-slate-100 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-amber-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {item.category}
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5">
                      <span>✨</span>
                      {item.title}
                    </h4>
                    <p className="text-slate-500 text-[11px] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </div>

                {/* Like buttons for cartoon images */}
                <div className="p-4 bg-amber-50/20 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-amber-600 uppercase tracking-wide">Creative Love</span>
                  <button 
                    onClick={(e) => handleLike(item.id, e)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 hover:bg-amber-100 border border-amber-100 text-amber-700 font-black text-xs rounded-full transition cursor-pointer active:scale-90"
                  >
                    <Heart size={12} className="fill-amber-500 text-amber-600" />
                    <span>{likesState[item.id] || item.initialLikes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Slogans Grid for Cartoons */}
          <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl p-6 sm:p-8 text-center text-white space-y-3 shadow-lg max-w-3xl mx-auto">
            <span className="text-2xl block">🌟</span>
            <h3 className="font-black text-lg sm:text-xl">Fueling Creativity & Youth Aspirations</h3>
            <p className="text-white/80 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
              We encourage academic learning, digital design, and artistic hobbies alongside physical football training. Creative fanart builds confidence and smiles!
            </p>
            <div className="pt-2">
              <span className="inline-block text-[10px] uppercase font-black tracking-widest text-amber-100 bg-amber-950/40 px-4 py-1.5 border border-white/20 rounded-full">
                #KIBAGARECREATIVEKIDS
              </span>
            </div>
          </div>
        </div>
      )}


        </>
      )}

      {/* ========================================================
          MODAL DRAWER MODULES
          ======================================================== */}

      {/* MODAL 1: PLAYER / SQUAD DETAIL DRAWER */}
      {selectedPlayer && (
        <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl overflow-hidden max-w-sm w-full border border-slate-200 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className={`p-6 text-center relative text-white ${
              selectedPlayer.category === 'girls'
                ? 'bg-gradient-to-br from-pink-500 via-rose-600 to-rose-700'
                : 'bg-gradient-to-br from-blue-500 via-indigo-600 to-indigo-700'
            }`}>
              <button
                onClick={() => setSelectedPlayer(null)}
                className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 p-1.5 rounded-full text-white cursor-pointer transition"
              >
                ✕
              </button>
              
              <div className="text-7xl mb-2 select-none">{selectedPlayer.emoji}</div>
              <h3 className="text-2xl font-black">{selectedPlayer.name}</h3>
              <p className="text-white/80 text-sm font-semibold">{selectedPlayer.role} · {selectedPlayer.ageGroup}</p>

              {selectedPlayer.jerseyNumber && (
                <span className="inline-block mt-3 bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Squad Number #{selectedPlayer.jerseyNumber}
                </span>
              )}
            </div>

            <div className="p-6 space-y-6">
              {selectedPlayer.quote && (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-slate-600 text-xs italic relative">
                  <span className="absolute -top-3 left-3 text-2xl text-emerald-300">"</span>
                  <p className="z-10 relative pl-2 leading-relaxed">{selectedPlayer.quote}</p>
                </div>
              )}

              <div className="space-y-3">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Squad Teammate Stats</h4>
                <div className="grid grid-cols-2 gap-3 font-medium">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                    <span className="block text-[10px] text-slate-400 uppercase">Matches Play</span>
                    <span className="text-xl font-black text-slate-800">{selectedPlayer.stats?.matchesPlayed}</span>
                  </div>
                  {selectedPlayer.stats?.goals !== undefined && (
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                      <span className="block text-[10px] text-slate-400 uppercase">Goals Scored</span>
                      <span className="text-xl font-black text-emerald-600">{selectedPlayer.stats?.goals}</span>
                    </div>
                  )}
                  {selectedPlayer.stats?.saves !== undefined && (
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                      <span className="block text-[10px] text-slate-400 uppercase">Saved Shots</span>
                      <span className="text-xl font-black text-emerald-600">{selectedPlayer.stats?.saves}</span>
                    </div>
                  )}
                  {selectedPlayer.stats?.cleanSheets !== undefined && (
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                      <span className="block text-[10px] text-slate-400 uppercase">Clean Sheets</span>
                      <span className="text-xl font-black text-blue-600">{selectedPlayer.stats?.cleanSheets}</span>
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={() => setSelectedPlayer(null)}
                className="w-full bg-slate-900 hover:bg-slate-850 text-white font-extrabold text-xs py-3 rounded-xl cursor-pointer transition"
              >
                Close Teammate Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: GROUND LIGHTBOX MODAL */}
      {selectedGroundImage && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full border border-slate-200 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="relative aspect-video bg-slate-950">
              <img 
                src={selectedGroundImage.image} 
                alt={selectedGroundImage.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedGroundImage(null)}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 w-9 h-9 rounded-full text-white flex items-center justify-center cursor-pointer transition text-sm"
              >
                ✕
              </button>
              <div className="absolute top-4 left-4 bg-emerald-600 border border-emerald-400 shadow text-white font-bold text-[10px] px-3 py-1 rounded-full uppercase">
                {selectedGroundImage.category}
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="space-y-1">
                <span className="text-[9px] font-black tracking-widest uppercase text-emerald-700">FC Pitch Specsheet</span>
                <h3 className="text-lg font-extrabold text-slate-900 leading-tight">{selectedGroundImage.title}</h3>
                <p className="text-slate-500 text-[11px] font-medium flex items-center gap-1.5 pt-0.5">
                  <MapPin size={12} className="text-emerald-600" />
                  <span>Located: {selectedGroundImage.location}</span>
                </p>
              </div>

              <p className="text-slate-600 text-xs leading-relaxed">
                {selectedGroundImage.description}
              </p>

              {selectedGroundImage.dimensions && (
                <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center justify-between text-xs font-mono text-slate-500">
                  <span className="font-semibold uppercase text-[10px]">PITCH SPATIAL MEASURES</span>
                  <span className="font-black text-slate-800">{selectedGroundImage.dimensions}</span>
                </div>
              )}

              <button
                onClick={() => setSelectedGroundImage(null)}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider rounded-xl transition"
              >
                Return to Grounds
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: VIDEO HIGHLIGHT STREAMING MODAL */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-slate-900 text-white rounded-3xl overflow-hidden max-w-2xl w-full border border-slate-800 shadow-2xl animate-in zoom-in-95 duration-200">
            
            {/* Header control board */}
            <div className="p-4 bg-slate-950 flex items-center justify-between border-b border-slate-850">
              <div className="flex items-center gap-2">
                <span className="p-1 px-2.5 rounded bg-emerald-950 text-emerald-400 font-extrabold text-[9px] uppercase tracking-wider">
                  {selectedVideo.category}
                </span>
                <span className="text-[10px] text-slate-400 font-mono font-bold font-semibold">Length: {selectedVideo.duration}</span>
              </div>
              <button
                onClick={() => {
                  setSelectedVideo(null);
                  setVideoPlaying(false);
                }}
                className="bg-slate-800 hover:bg-rose-900 px-3 py-1 rounded-xl text-white text-xs font-black transition cursor-pointer"
              >
                Close Video Player
              </button>
            </div>

            {/* REAL PLAYING NATIVE HTML5 VIDEO STREAM CONTAINER */}
            <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden group/player">
              {selectedVideo.videoUrl.includes('facebook.com') || selectedVideo.videoUrl.includes('fb.watch') ? (
                <iframe
                  src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(selectedVideo.videoUrl)}&show_text=false&t=0`}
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
                  key={selectedVideo.id}
                  src={selectedVideo.videoUrl}
                  autoPlay={videoPlaying}
                  controls
                  loop
                  muted={isMuted}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              )}
              
              {/* Optional overlay state to warn about sound */}
              {!(selectedVideo.videoUrl.includes('facebook.com') || selectedVideo.videoUrl.includes('fb.watch')) && (
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="bg-black/60 hover:bg-emerald-600 backdrop-blur-xs p-2 rounded-xl text-white transition flex items-center gap-1 text-[10px] font-black uppercase cursor-pointer"
                    title={isMuted ? "Unmute video feed" : "Mute video feed"}
                  >
                    {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                    <span>{isMuted ? "Muted (Tap to Unmute)" : "Sound On"}</span>
                  </button>
                </div>
              )}

              {/* Streaming state watermark */}
              <span className="absolute bottom-4 left-4 bg-emerald-600/90 backdrop-blur-xs px-2.5 py-1 rounded font-mono text-[9px] font-black uppercase tracking-widest text-slate-950 pointer-events-none select-none z-10">
                ● LIVE FEED RECORDED AT KIBAGARE
              </span>
            </div>

            {/* Bottom details card */}
            <div className="p-6 space-y-4 bg-slate-950">
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest">KIBAGARE DOCUMENTARY TAPE</span>
                <h3 className="text-white text-lg font-black tracking-tight leading-snug">{selectedVideo.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed pt-1">
                  {selectedVideo.description}
                </p>
              </div>

              <div className="p-3 bg-slate-900 border border-slate-850 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                <span className="text-slate-400">Does this inspire you? Support our video media team.</span>
                <button
                  onClick={() => {
                    const savedKey = `like_vid_${selectedVideo.id}`;
                    const items = { ...likesState, [savedKey]: (likesState[savedKey] || 0) + 1 };
                    setLikesState(items);
                    localStorage.setItem('kibagare_gallery_likes', JSON.stringify(items));
                  }}
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-lg text-[10px] uppercase transition cursor-pointer flex items-center gap-1"
                >
                  <ThumbsUp size={10} />
                  <span>Recommend Reel</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}

// Dummy helper object for thumbsup
const ThumbsUp = ({ size }: { size: number }) => (
  <span>👍</span>
);
