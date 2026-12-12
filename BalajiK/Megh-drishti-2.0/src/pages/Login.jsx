import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Radio,
  Shield,
  Lock,
  Mail,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MapPin
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useApp();

  const [email, setEmail] = useState('rajesh.sharma@meghdrishti.gov.in');
  const [password, setPassword] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your officer email');
      return;
    }
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      login(email, password);
      setIsLoading(false);
      navigate('/');
    }, 400);
  };

  const handleDemoLogin = () => {
    setEmail('rajesh.sharma@meghdrishti.gov.in');
    setPassword('MissionControl2026!');
    setIsLoading(true);
    setTimeout(() => {
      login('rajesh.sharma@meghdrishti.gov.in', 'demo');
      setIsLoading(false);
      navigate('/');
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#070b16] relative flex items-center justify-center p-4 overflow-hidden">
      {/* Dynamic Background Topography & Radar Glow */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(#06b6d4 1px, transparent 1px)',
            backgroundSize: '32px 32px'
          }}
        />

        {/* Ambient colored lighting */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl animate-pulse-subtle" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      </div>

      {/* Main Login Card */}
      <div className="relative z-10 max-w-md w-full bg-[#0d1527]/90 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/40">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/20 mb-2">
            <Radio className="w-7 h-7" />
          </div>

          <div className="flex items-center justify-center gap-2">
            <h1 className="text-2xl font-black tracking-tight text-white">
              MEGH-DRISHTI <span className="text-cyan-400">2.0</span>
            </h1>
            <span className="text-[10px] uppercase font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
              SIH 2026
            </span>
          </div>

          <p className="text-xs text-cyan-300 font-medium tracking-wide uppercase font-mono">
            AI-Powered Road Risk Intelligence & Early Warning System
          </p>

          <p className="text-xs text-slate-400">
            Dedicated geospatial hazard monitoring for the North Eastern Region (NER)
          </p>
        </div>

        {/* Demo Fast Login Ribbon */}
        <div className="mt-6 p-3 rounded-xl bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-transparent border border-cyan-500/30 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
            <div className="text-left leading-tight">
              <span className="text-xs font-bold text-white block">Evaluator Quick Pass</span>
              <span className="text-[10px] text-slate-400">Chief Highway Operations Officer</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleDemoLogin}
            className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono transition-colors shadow-md shadow-cyan-500/25"
          >
            1-Click Login
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Email input */}
          <div className="space-y-1.5 text-left">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 font-mono">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>Officer Email Address</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="officer@meghdrishti.gov.in"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#080d19] border border-slate-700 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors font-mono"
            />
          </div>

          {/* Password input */}
          <div className="space-y-1.5 text-left">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 font-mono">
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Secure Access Key</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#080d19] border border-slate-700 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors font-mono"
            />
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded bg-slate-800 border-slate-700 text-cyan-500 focus:ring-cyan-500"
              />
              <span>Remember station session</span>
            </label>
            <span className="text-cyan-400 hover:underline cursor-pointer">Security Protocol v2</span>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-600/20 transition-all font-mono"
          >
            <span>{isLoading ? 'Verifying Credentials...' : 'Access Mission Control'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Security badges footer */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <div className="flex items-center gap-1">
            <Shield className="w-3 h-3 text-emerald-400" />
            <span>256-bit Encrypted</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-cyan-400" />
            <span>NER Command Grid</span>
          </div>
        </div>
      </div>
    </div>
  );
}
