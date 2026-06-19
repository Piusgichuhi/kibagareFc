import React, { useState } from 'react';
import { BarChart2 } from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid,
  Cell
} from 'recharts';
import { Match } from '../../types';

interface CoachAnalyticsProps {
  isCoachMode: boolean;
  matches: Match[];
}

export default function CoachAnalytics({ isCoachMode, matches }: CoachAnalyticsProps) {
  // Localized view selector control state for coach analytics
  const [chartView, setChartView] = useState<'gender' | 'age' | 'totals'>('gender');

  if (!isCoachMode) return null;

  // Past matches computation for admin analytics dashboard view
  const pastMatches = matches.filter(m => m.type === 'past');
  
  let totalWins = 0;
  let totalDraws = 0;
  let totalLosses = 0;

  let boysWins = 0;
  let boysDraws = 0;
  let boysLosses = 0;

  let girlsWins = 0;
  let girlsDraws = 0;
  let girlsLosses = 0;

  // Age groups
  let u15Wins = 0, u15Draws = 0, u15Losses = 0;
  let u18Wins = 0, u18Draws = 0, u18Losses = 0;
  let u20Wins = 0, u20Draws = 0, u20Losses = 0;
  let adultsWins = 0, adultsDraws = 0, adultsLosses = 0;

  pastMatches.forEach(m => {
    if (m.scoreKibagare !== undefined && m.scoreOpponent !== undefined) {
      const kg = m.scoreKibagare;
      const op = m.scoreOpponent;
      
      const isWin = kg > op;
      const isLoss = kg < op;
      const isDraw = kg === op;
      
      if (isWin) {
        totalWins++;
        if (m.category === 'boys') boysWins++;
        else if (m.category === 'girls') girlsWins++;
        
        if (m.ageGroup === 'U-15') u15Wins++;
        else if (m.ageGroup === 'U-18') u18Wins++;
        else if (m.ageGroup === 'U-20') u20Wins++;
        else if (m.ageGroup === 'Adults') adultsWins++;
      } else if (isLoss) {
        totalLosses++;
        if (m.category === 'boys') boysLosses++;
        else if (m.category === 'girls') girlsLosses++;
        
        if (m.ageGroup === 'U-15') u15Losses++;
        else if (m.ageGroup === 'U-18') u18Losses++;
        else if (m.ageGroup === 'U-20') u20Losses++;
        else if (m.ageGroup === 'Adults') adultsLosses++;
      } else {
        totalDraws++;
        if (m.category === 'boys') boysDraws++;
        else if (m.category === 'girls') girlsDraws++;
        
        if (m.ageGroup === 'U-15') u15Draws++;
        else if (m.ageGroup === 'U-18') u18Draws++;
        else if (m.ageGroup === 'U-20') u20Draws++;
        else if (m.ageGroup === 'Adults') adultsDraws++;
      }
    }
  });

  const genderData = [
    {
      name: 'Wins',
      Boys: boysWins,
      Girls: girlsWins,
    },
    {
      name: 'Draws',
      Boys: boysDraws,
      Girls: girlsDraws,
    },
    {
      name: 'Losses',
      Boys: boysLosses,
      Girls: girlsLosses,
    }
  ];

  const ageData = [
    {
      name: 'Wins',
      'U-15': u15Wins,
      'U-18': u18Wins,
      'U-20': u20Wins,
      'Adults': adultsWins,
    },
    {
      name: 'Draws',
      'U-15': u15Draws,
      'U-18': u18Draws,
      'U-20': u20Draws,
      'Adults': adultsDraws,
    },
    {
      name: 'Losses',
      'U-15': u15Losses,
      'U-18': u18Losses,
      'U-20': u20Losses,
      'Adults': adultsLosses,
    }
  ];

  const totalData = [
    {
      name: 'Wins 🏆',
      Count: totalWins,
      color: '#10b981'
    },
    {
      name: 'Draws 🤝',
      Count: totalDraws,
      color: '#f59e0b'
    },
    {
      name: 'Losses ⚠️',
      Count: totalLosses,
      color: '#ef4444'
    }
  ];

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-xs space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
            <BarChart2 size={20} />
          </span>
          <div>
            <h3 className="text-sm uppercase font-black tracking-wider text-slate-900">
              Coach Analytics Dashboard
            </h3>
            <p className="text-[11px] text-slate-500 font-medium">
              Dynamic visual reporting of match wins, losses, and draws from all {pastMatches.length} recorded match results.
            </p>
          </div>
        </div>
        
        {/* View Selector Controls */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setChartView('gender')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-black uppercase tracking-tight transition cursor-pointer ${
              chartView === 'gender' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-705'
            }`}
          >
            Boys vs Girls
          </button>
          <button
            type="button"
            onClick={() => setChartView('age')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-black uppercase tracking-tight transition cursor-pointer ${
              chartView === 'age' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-705'
            }`}
          >
            By Age bracket
          </button>
          <button
            type="button"
            onClick={() => setChartView('totals')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-black uppercase tracking-tight transition cursor-pointer ${
              chartView === 'totals' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-705'
            }`}
          >
            Simple Totals
          </button>
        </div>
      </div>

      {/* Quick Metrics Cards */}
      <div className="grid grid-cols-3 gap-3 md:gap-4 text-center">
        <div className="bg-emerald-50 border border-emerald-100/60 rounded-2xl p-3 sm:p-4">
          <span className="text-[9px] font-black uppercase tracking-widest text-emerald-700 block">Total Wins</span>
          <span className="text-2xl sm:text-3xl font-black text-emerald-800 tracking-tight">{totalWins}</span>
          <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">
            {pastMatches.length > 0 ? `${Math.round((totalWins / pastMatches.length) * 100)}% Win Rate` : '0%'}
          </span>
        </div>
        <div className="bg-amber-50 border border-amber-100/60 rounded-2xl p-3 sm:p-4">
          <span className="text-[9px] font-black uppercase tracking-widest text-amber-700 block">Total Draws</span>
          <span className="text-2xl sm:text-3xl font-black text-amber-800 tracking-tight">{totalDraws}</span>
          <span className="text-[10px] text-amber-600 font-bold block mt-0.5">
            {pastMatches.length > 0 ? `${Math.round((totalDraws / pastMatches.length) * 100)}% Tie Rate` : '0%'}
          </span>
        </div>
        <div className="bg-rose-50 border border-rose-100/60 rounded-2xl p-3 sm:p-4">
          <span className="text-[9px] font-black uppercase tracking-widest text-rose-700 block">Total Losses</span>
          <span className="text-2xl sm:text-3xl font-black text-rose-800 tracking-tight">{totalLosses}</span>
          <span className="text-[10px] text-rose-600 font-bold block mt-0.5">
            {pastMatches.length > 0 ? `${Math.round((totalLosses / pastMatches.length) * 100)}% Loss Rate` : '0%'}
          </span>
        </div>
      </div>

      {/* Recharts Bar Chart Wrapper */}
      <div className="h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={
              (chartView === 'gender' 
                ? genderData 
                : chartView === 'age' 
                  ? ageData 
                  : totalData) as any[]
            }
            margin={{ top: 10, right: 10, left: -22, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              tick={{ fill: '#64748b', fontSize: 11, fontWeight: '700' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              tick={{ fill: '#64748b', fontSize: 11, fontWeight: '600' }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip 
              cursor={{ fill: '#f8fafc', radius: 8 }}
              contentStyle={{
                backgroundColor: '#1e293b',
                borderRadius: '12px',
                border: 'none',
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: 500,
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
              itemStyle={{ color: '#f8fafc', fontWeight: 'bold' }}
            />
            <Legend 
              wrapperStyle={{ fontSize: '11px', fontWeight: 'bold', paddingTop: '10px' }}
              iconType="circle"
              iconSize={8}
            />
            
            {chartView === 'gender' && (
              <>
                <Bar dataKey="Boys" fill="#0284c7" name="Boys Squad" radius={[6, 6, 0, 0]} barSize={28} />
                <Bar dataKey="Girls" fill="#db2777" name="Girls Squad" radius={[6, 6, 0, 0]} barSize={28} />
              </>
            )}

            {chartView === 'age' && (
              <>
                <Bar dataKey="U-15" fill="#14b8a6" name="U-15 Squad" radius={[5, 5, 0, 0]} barSize={16} />
                <Bar dataKey="U-18" fill="#6366f1" name="U-18 Squad" radius={[5, 5, 0, 0]} barSize={16} />
                <Bar dataKey="U-20" fill="#a855f7" name="U-20 Squad" radius={[5, 5, 0, 0]} barSize={16} />
                <Bar dataKey="Adults" fill="#f43f5e" name="Adults" radius={[5, 5, 0, 0]} barSize={16} />
              </>
            )}

            {chartView === 'totals' && (
              <Bar dataKey="Count" name="Total Count" radius={[8, 8, 0, 0]} barSize={44}>
                {totalData.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={entry.color} />
                ))}
              </Bar>
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
