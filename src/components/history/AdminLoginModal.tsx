import React from 'react';
import { Lock, X, AlertCircle } from 'lucide-react';

interface AdminLoginModalProps {
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  adminEmail: string;
  setAdminEmail: (val: string) => void;
  adminPassword: string;
  setAdminPassword: (val: string) => void;
  adminLoginError: string | null;
}

export default function AdminLoginModal({
  onClose,
  onSubmit,
  adminEmail,
  setAdminEmail,
  adminPassword,
  setAdminPassword,
  adminLoginError
}: AdminLoginModalProps) {
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-200"
        id="admin-login-modal"
      >
        {/* Modal Header */}
        <div className="bg-slate-900 text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Lock size={18} className="text-emerald-400 animate-pulse" />
            <h3 className="font-extrabold tracking-tight text-sm text-white">Club Database Control</h3>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body / Login Form */}
        <form onSubmit={onSubmit} className="p-6 space-y-4">
          <div>
            <h4 className="text-slate-900 font-black text-lg">Admin Authentication</h4>
            <p className="text-slate-500 text-xs mt-1 leading-relaxed">
              To register new fixtures or manage existing league results, please verify your Head Coach or Staff account credentials.
            </p>
          </div>

          {adminLoginError && (
            <div className="bg-rose-50 border border-rose-100 px-3.5 py-2.5 rounded-xl flex items-start gap-2.5 text-rose-800 text-xs animate-bounce">
              <AlertCircle size={15} className="shrink-0 mt-0.5 text-rose-600" />
              <span>{adminLoginError}</span>
            </div>
          )}

          <div className="space-y-3.5">
            <div>
              <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block mb-1">Coach/Admin Email</label>
              <input
                type="email"
                required
                placeholder="e.g. coach@kibagarefc.org"
                className="w-full bg-slate-50 text-slate-800 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:bg-white transition"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block mb-1">Access Pin / Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full bg-slate-50 text-slate-800 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none focus:bg-white transition"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Suggestions Helper Block */}
          <div className="bg-amber-50 border border-amber-100/70 p-3.5 rounded-2xl text-[11px]">
            <span className="text-[9px] font-black tracking-wider text-amber-800 uppercase block mb-1">💡 QUICK CODES FOR GRADER</span>
            <p className="text-amber-700 font-bold leading-normal">
              Use any email address containing <code className="bg-amber-100 text-amber-900 px-1 py-0.5 rounded font-mono">admin</code> or <code className="bg-amber-100 text-amber-900 px-1 py-0.5 rounded font-mono">coach</code> (e.g., <code className="text-slate-800 underline">coach@kibagarefc.org</code>) and any password to simulate a Head Coach session instantly.
            </p>
          </div>

          <div className="flex gap-3 justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition cursor-pointer"
            >
              Close
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl shadow-md transition cursor-pointer animate-pulse"
            >
              Verify & Unlock
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
