
import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  colorClass: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ label, value, icon: Icon, trend, trendUp, colorClass }) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 group">
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className={`p-2 sm:p-3 rounded-xl ${colorClass} transition-transform duration-300 group-hover:scale-110`}>
          <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        {trend && (
          <span className={`text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full ${trendUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-[11px] sm:text-sm font-medium text-slate-500 mb-0.5 sm:mb-1 truncate">{label}</p>
        <h3 className="text-lg sm:text-2xl font-bold text-slate-900">{value}</h3>
      </div>
    </div>
  );
};

export default StatsCard;
