import React, { useState, useEffect } from 'react';
import { User, Mail, Lock, Camera, CheckCircle2, ShieldCheck, UserCircle } from 'lucide-react';
import { authService, type UserProfile } from '../../../api/auth';
import AdminPageHeader from '../../components/PageHeader';

export default function AdminProfile() {
  const [activeTab, setActiveTab] = useState<'overview' | 'edit' | 'password'>('overview');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    const userJson = localStorage.getItem('bange_user');
    if (userJson) setUser(JSON.parse(userJson));
  }, []);

  const [formData, setFormData] = useState({
    nom: '', email: ''
  });

  const [passwordData, setPasswordData] = useState({
    current_password: '', new_password: '', confirm_password: ''
  });

  useEffect(() => {
    if (user) {
      setFormData({
        nom: user.name || '',
        email: user.email || '',
      });
    }
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await authService.updateProfile({
          name: formData.nom,
          email: formData.email
      });
      alert("Profil mis à jour !");
      window.location.reload();
    } catch  { 
      alert("Erreur lors de la mise à jour");
    } finally { setIsSubmitting(false); }
  };

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (passwordData.new_password !== passwordData.confirm_password) {
            alert("Le nouveau mot de passe et la confirmation ne correspondent pas !");
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await authService.changePassword({
                password: passwordData.current_password, 
                new_password: passwordData.new_password,
                confirm_password: passwordData.confirm_password
            });

            if (response.data.status === 'success') {
                alert(response.data.message);
                setPasswordData({ current_password: '', new_password: '', confirm_password: '' });
            }
        } catch (error: unknown) { // 1. On change 'err: any' par 'error: unknown'
            // 2. On définit une interface locale ou un cast pour accéder aux données d'Axios sans utiliser 'any'
            const err = error as { response?: { data?: { message?: string } } };
            
            const errorMessage = err.response?.data?.message || "Une erreur est survenue";
            alert(errorMessage);
        } finally {
            setIsSubmitting(false);
        }
    };

  if (!user) return null;

  return (
    <div className="space-y-8 font-sans pb-20">
      <AdminPageHeader titre="Mon" soustitre="Profil" lien={[{ label: "Dashboard", path: "/admin" }]} currentPage="Paramètres profil" />

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-lg border border-(--primary-color) shadow-xl shadow-slate-200/50 p-8 text-center">
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="w-full h-full rounded-full border-4 border-white shadow-xl overflow-hidden bg-slate-50 flex items-center justify-center text-(--primary-color)">
                <UserCircle size={80} strokeWidth={1} />
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-(--primary-color) text-white rounded-full shadow-lg hover:scale-110 transition-transform cursor-pointer">
                <Camera size={16} />
              </button>
            </div>
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter italic" style={{ fontFamily: 'var(--font-bange-main)' }}>
              {user.name}
            </h2>
            <p className="text-[10px] font-black text-(--primary-color) uppercase tracking-[0.2em] mb-4">Administrateur Système</p>
            <div className="pt-6 border-t border-slate-50 flex flex-col gap-3">
               <div className="flex items-center gap-3 text-slate-500 text-xs font-bold px-4 py-2 bg-slate-50 rounded-xl">
                  <Mail size={14} /> {user.email}
               </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="bg-white rounded-lg border border-(--primary-color) shadow-xl shadow-slate-200/50 overflow-hidden">
            <div className="flex border-b border-slate-50 bg-slate-50/50 p-2">
              <button onClick={() => setActiveTab('overview')} className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all cursor-pointer border-none ${activeTab === 'overview' ? 'bg-white text-(--primary-color) shadow-sm' : 'text-slate-400 bg-transparent'}`}>
                Infos Profil
              </button>
              <button onClick={() => setActiveTab('edit')} className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all cursor-pointer border-none ${activeTab === 'edit' ? 'bg-white text-(--primary-color) shadow-sm' : 'text-slate-400 bg-transparent'}`}>
                Modifier
              </button>
              <button onClick={() => setActiveTab('password')} className={`flex-1 py-4 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all cursor-pointer border-none ${activeTab === 'password' ? 'bg-white text-(--primary-color) shadow-sm' : 'text-slate-400 bg-transparent'}`}>
                Sécurité
              </button>
            </div>

            <div className="p-8 md:p-12">
              {activeTab === 'overview' && (
                <div className="space-y-8 animate-in fade-in duration-500">
                  <div>
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                      <ShieldCheck size={16} className="text-(--primary-color)" /> Détails du compte
                    </h3>
                    <div className="grid gap-6">
                      <DetailRow icon={User} label="Identité" value={user.name} />
                      <DetailRow icon={Mail} label="Email Professionnel" value={user.email} />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'edit' && (
                <form onSubmit={handleUpdateProfile} className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Correction : (v: string) => ... pour le typage du paramètre (Ligne 148, 149) */}
                    <InputGroup label="Nom" value={formData.nom} onChange={(v: string) => setFormData({...formData, nom: v})} />
                    <InputGroup label="Email" value={formData.email} type="email" onChange={(v: string) => setFormData({...formData, email: v})} />
                  </div>                  
                  <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-(--primary-color) text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-green-900/20 hover:bg-[#1e632f] transition-all flex items-center justify-center gap-2 cursor-pointer border-none">
                    {isSubmitting ? "Enregistrement..." : "Mettre à jour le profil"} <CheckCircle2 size={16}/>
                  </button>
                </form>
              )}

              {activeTab === 'password' && (
                <form onSubmit={handleChangePassword} className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
                  {/* Correction : Typage v: string (Ligne 160, 162, 163) */}
                  <InputGroup label="Ancien mot de passe" type="password" value={passwordData.current_password} onChange={(v: string) => setPasswordData({...passwordData, current_password: v})} />
                  <div className="grid md:grid-cols-2 gap-6">
                    <InputGroup label="Nouveau mot de passe" type="password" value={passwordData.new_password} onChange={(v: string) => setPasswordData({...passwordData, new_password: v})} />
                    <InputGroup label="Confirmer" type="password" value={passwordData.confirm_password} onChange={(v: string) => setPasswordData({...passwordData, confirm_password: v})} />
                  </div>
                  <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-[#862333] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-red-900/20 hover:bg-[#6b1c29] transition-all flex items-center justify-center gap-2 cursor-pointer border-none">
                    {isSubmitting ? "Modification..." : "Changer le mot de passe"} <Lock size={16}/>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- SOUS-COMPOSANTS TYPÉS ---

// Correction : Typage des props au lieu de any (Ligne 180)
interface DetailRowProps {
    icon: React.ElementType;
    label: string;
    value: string;
}

const DetailRow = ({ icon: Icon, label, value }: DetailRowProps) => (
  <div className="flex items-center justify-between py-4 border-b border-slate-50 last:border-0">
    <div className="flex items-center gap-3">
      <Icon size={16} className="text-slate-300" />
      <span className="text-xs font-bold text-slate-400 uppercase">{label}</span>
    </div>
    <span className="text-sm font-bold text-slate-700 italic uppercase">{value}</span>
  </div>
);

// Correction : Typage des props au lieu de any (Ligne 190)
interface InputGroupProps {
    label: string;
    value: string;
    type?: string;
    onChange: (value: string) => void;
}

const InputGroup = ({ label, value, type = "text", onChange }: InputGroupProps) => (
  <div className="space-y-2 text-left">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">{label}</label>
    <input 
      type={type} value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-4 focus:ring-[#008425]/5 focus:bg-white transition-all outline-none text-sm font-bold text-slate-700" 
    />
  </div>
);