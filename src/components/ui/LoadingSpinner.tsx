/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Loader2, Sparkles, RefreshCw } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
  className?: string;
}

export default function LoadingSpinner({ 
  message = "Syncing club database records...", 
  className = "" 
}: LoadingSpinnerProps) {
  return (
    <div className={`flex flex-col items-center justify-center p-12 text-center animate-in fade-in duration-300 ${className}`}>
      <div className="relative mb-4 flex items-center justify-center">
        {/* Glow halo behind the spinner */}
        <div className="absolute w-16 h-16 rounded-full bg-emerald-500/10 blur-xl animate-pulse" />
        
        {/* Outer moving dashed ring */}
        <div className="absolute w-14 h-14 rounded-full border border-dashed border-slate-205/60 animate-spin-slow" />
        
        {/* Center glowing emerald ring */}
        <div className="relative p-3.5 bg-slate-900 text-emerald-450 rounded-2xl border border-slate-800 shadow-md">
          <RefreshCw className="animate-spin text-emerald-400" size={24} />
        </div>

        {/* Small sparkle accent */}
        <span className="absolute -top-1 -right-1 text-emerald-500 animate-bounce">
          <Sparkles size={12} className="fill-current" />
        </span>
      </div>

      <div className="space-y-1">
        <p className="text-xs font-black uppercase text-slate-800 tracking-wider">
          {message}
        </p>
        <p className="text-[10px] text-slate-500 font-bold font-mono">
          Nairobi Slum Community Ingress
        </p>
      </div>
    </div>
  );
}
