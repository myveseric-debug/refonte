import { Search, Filter } from 'lucide-react';

interface AdminSearchProps {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

export default function AdminSearch({ placeholder, value, onChange }: AdminSearchProps) {
  return (
    <div className="bg-gray-100 p-4 rounded-2xl border border-gray-200 flex flex-col md:flex-row gap-4 items-center">
      <div className="relative grow w-full">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-12 pr-6 py-3 bg-white border border-gray-200 rounded-xl focus:ring-4 focus:ring-(--primary-color)/5 focus:border-(--primary-color) transition-all font-medium text-sm outline-none shadow-sm"
        />
      </div>
      <button className="p-3 bg-white text-gray-500 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all cursor-pointer shadow-sm">
        <Filter size={16} />
      </button>
    </div>
  );
}