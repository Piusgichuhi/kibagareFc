/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Mail, Phone, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

interface FooterProps {
  setTab: (tab: string) => void;
  onOpenAuth: () => void;
}

export default function Footer({ setTab, onOpenAuth }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo Brand / Mission */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-black tracking-tight text-white">⚽ Kibagare Slums FC</span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Football for hope and positive change. We nurture young talent, build discipline, and inspire children from the Kibagare settlement in Nairobi, Kenya.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a href="#" className="p-2 bg-slate-900 hover:bg-emerald-600 rounded-lg text-slate-450 hover:text-white transition" title="Twitter">
                🐦
              </a>
              <a href="#" className="p-2 bg-slate-900 hover:bg-rose-600 rounded-lg text-slate-450 hover:text-white transition" title="Instagram">
                📸
              </a>
              <a href="#" className="p-2 bg-slate-900 hover:bg-red-600 rounded-lg text-slate-450 hover:text-white transition" title="YouTube">
                📺
              </a>
              <a href="#" className="p-2 bg-slate-900 hover:bg-emerald-700 rounded-lg text-slate-450 hover:text-white transition" title="TikTok">
                🎵
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-2.5 col-span-1 space-y-3.5">
            <h5 className="font-extrabold text-white text-xs uppercase tracking-widest text-slate-100">Explore Club</h5>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <button onClick={() => setTab('home')} className="hover:text-amber-400 transition cursor-pointer">
                  Home Pitch
                </button>
              </li>
              <li>
                <button onClick={() => setTab('gallery')} className="hover:text-amber-400 transition cursor-pointer">
                  Roster & Gallery
                </button>
              </li>
              <li>
                <button onClick={() => setTab('categories')} className="hover:text-amber-400 transition cursor-pointer">
                  Team Categories
                </button>
              </li>
              <li>
                <button onClick={() => setTab('about')} className="hover:text-amber-400 transition cursor-pointer">
                  Story & Impact
                </button>
              </li>
            </ul>
          </div>

          {/* Support / Contact */}
          <div className="md:col-span-4.5 col-span-1 space-y-3.5">
            <h5 className="font-extrabold text-white text-xs uppercase tracking-widest text-slate-100">Contact & Support</h5>
            
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-emerald-500 shrink-0" />
                <span>Kibagare Neighborhood, Westlands, Nairobi, Kenya</span>
              </div>
              
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-emerald-500 shrink-0" />
                <span>+254 712 345 678 (Coach Juma)</span>
              </div>

              <div className="flex items-center gap-2">
                <Mail size={14} className="text-emerald-500 shrink-0" />
                <span>kibagareslumsfc@gmail.com</span>
              </div>
            </div>

            <div className="pt-2">
              <button 
                onClick={onOpenAuth}
                className="inline-flex items-center gap-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-[10px] uppercase tracking-wider px-4 py-2.5 rounded-xl transition shadow-md shadow-amber-950/20 cursor-pointer"
              >
                <Heart size={10} className="fill-current" />
                <span>Support Equipment Pledge</span>
              </button>
            </div>
          </div>

        </div>

        {/* Divider bar */}
        <div className="border-t border-slate-900 mt-10 pt-6 text-center text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {currentYear} Kibagare Slums Football Club. Dedicated to children's potential in Nairobi.</p>
          <div className="flex items-center gap-1.5 font-semibold text-[10px]">
            <ShieldCheck size={12} className="text-emerald-500" />
            <span>Community Empowered Website · Built with ❤️ & React + Tailwind 4</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
