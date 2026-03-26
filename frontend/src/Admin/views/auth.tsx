import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Send, RefreshCcw } from 'lucide-react';
import { authService } from '../../api/auth';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await authService.login({ email, password });
      navigate('/admin');
    } catch {
      setError('Identifiants incorrects. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex items-center justify-center p-4 md:p-6 font-sans">
      
      {/* CONTAINER PRINCIPAL */}
      <div className="max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-white">
        
        {/* --- PARTIE GAUCHE : IMAGE & DÉGRADÉ (image-container) --- */}
        <div className="hidden lg:flex w-1/2 relative flex-col justify-center items-center p-12 text-white overflow-hidden"
             style={{ background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color1) 100%)' }}>
          
          {/* L'image avec l'animation de zoom */}
          <div className="relative z-10 w-full flex flex-col items-center">
            <img 
              src="/images/vectors/login-illustration.svg" 
              alt="Login visual" 
              className="w-4/5 h-auto animate-bange-zoom drop-shadow-2xl"
            />
            <h2 className="text-3xl font-black italic uppercase tracking-tighter mt-10" 
                style={{ fontFamily: 'var(--font-bange-main)' }}>
              Welcome back !
            </h2>
          </div>

          {/* Décoration en arrière-plan */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white"></path>
            </svg>
          </div>
        </div>

        {/* --- PARTIE DROITE : LE FORMULAIRE --- */}
        <div className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
          
          {/* LOGO BANGE */}
          <div className="text-center mb-8">
            <img        
              src="/images/logo.png" 
              alt="Bange Logo" 
              className="h-12 mx-auto mb-4" 
            />
            <p className="text-slate-500 font-medium text-sm">Connectez-vous à votre compte admin.</p>
          </div>

          {/* Message d'erreur */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-bold rounded-r-lg italic animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            
            {/* Champ Email */}
            <div className="space-y-1">
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-(--primary-color) transition-colors" size={18} />
                <input 
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Adresse email professionnel..."
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-(--primary-color) focus:bg-white focus:ring-4 focus:ring-(--primary-color)/5 transition-all text-sm font-bold text-slate-700"
                />
              </div>
            </div>

            {/* Champ Mot de passe */}
            <div className="space-y-1">
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-(--primary-color) transition-colors" size={18} />
                <input 
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mot de passe"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-(--primary-color) focus:bg-white focus:ring-4 focus:ring-(--primary-color)/5 transition-all text-sm font-bold text-slate-700"
                />
              </div>
            </div>

            {/* Options */}
            <div className="flex items-center justify-between px-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 accent-(--primary-color)" />
                <span className="text-xs text-slate-500 font-medium group-hover:text-slate-800 transition-colors">Se souvenir de moi</span>
              </label>
            </div>

            {/* Bouton de connexion */}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-(--primary-color) text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-green-900/20 hover:bg-[#1e632f] active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer disabled:bg-slate-300"
            >
              {loading ? (
                <RefreshCcw className="animate-spin" size={18} />
              ) : (
                <>
                  Se connecter
                  <Send size={16} />
                </>
              )}
            </button>
          </form>

          {/* Footer du formulaire */}
          <div className="mt-10 pt-6 border-t border-slate-100 text-center">
            
          </div>

        </div>
      </div>
      
    
    </div>
  );
}