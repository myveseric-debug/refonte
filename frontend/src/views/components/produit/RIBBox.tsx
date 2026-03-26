import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function RIBBlock({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-2 p-4 bg-white rounded-2xl shadow-sm border border-gray-50">
      <span className="text-[10px] font-black text-(--primary-color) uppercase tracking-widest">{label}</span>
      <span className="text-sm md:text-lg font-bold text-gray-800 tabular-nums">{value}</span>
      <button 
        onClick={handleCopy}
        className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400 hover:text-(--primary-color) transition-colors cursor-pointer self-start"
      >
        {copied ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
        {copied ? "Copié !" : "Copier"}
      </button>
    </div>
  );
}