import { useState, useEffect } from 'react';
import { Shield, Lock, Building2, Eye, EyeOff, ArrowRight, X } from 'lucide-react';

interface LoginProps {
  onLogin: (industry: string) => void;
  onClose: () => void;
}

export default function IndustryLogin({ onLogin, onClose }: LoginProps) {
  const [industry, setIndustry] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!industry.trim() || !password.trim()) {
      setError('Please enter both Industry Name and Password');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => onLogin(industry.trim()), 800);
  };

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6"
      style={{ background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(8px)' }}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-sm sm:max-w-md w-full p-6 sm:p-7 fade-up"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-7 h-7 rounded-lg flex items-center justify-center bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          <X size={14} className="text-slate-500" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-900 border border-slate-800">
            <Shield size={18} className="text-white" />
          </div>
          <div>
            <p className="text-[15px] font-black text-slate-900 leading-none tracking-tight">Vigil</p>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">Industrial Safety Intelligence</p>
          </div>
        </div>

        <h3 className="text-[18px] font-bold text-slate-900 mb-1">Industry Login</h3>
        <p className="text-[12px] text-slate-400 mb-5">Authenticate to access your dashboard</p>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="label block mb-1.5">Industry Name</label>
            <div className="relative">
              <Building2 size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={industry}
                onChange={e => setIndustry(e.target.value)}
                placeholder="e.g. Reliance Industries"
                className="input-field w-full pl-9 pr-3 py-2.5 text-[13px]"
                autoFocus
              />
            </div>
          </div>

          <div>
            <label className="label block mb-1.5">Password</label>
            <div className="relative">
              <Lock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input-field w-full pl-9 pr-10 py-2.5 text-[13px]"
              />
              <button
                type="button"
                onClick={() => setShowPass(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPass ? <EyeOff size={13} /> : <Eye size={13} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-[11px] text-red-600 font-medium">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-[13px] font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-all disabled:opacity-60"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Authenticating...
              </span>
            ) : (
              <>
                Access Dashboard <ArrowRight size={14} />
              </>
            )}
          </button>
        </form>

        <p className="text-[10px] text-slate-400 text-center mt-4">
          Secure login · Demo mode accepts any credentials
        </p>
      </div>
    </div>
  );
}
