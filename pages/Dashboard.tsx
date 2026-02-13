
import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Building, 
  LandPlot, 
  Bed, 
  Users, 
  TrendingUp, 
  ArrowRight,
  Plus,
  Mail,
  Calendar
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { propertyService, leadService } from '../services/api';
import { Property, Lead } from '../types';
import StatsCard from '../components/StatsCard';
import Loader from '../components/Loader';

const Dashboard: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propData, leadData] = await Promise.all([
          propertyService.getAll(),
          leadService.getAll()
        ]);
        setProperties(propData || []);
        setLeads(leadData || []);
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader />;

  const stats = [
    {
      label: 'Total Properties',
      value: properties.length,
      icon: Home,
      colorClass: 'bg-indigo-100 text-indigo-600',
      trend: '+12%',
      trendUp: true
    },
    {
      label: 'Flats',
      value: properties.filter(p => p.type === 'flat').length,
      icon: Building,
      colorClass: 'bg-blue-100 text-blue-600',
      trend: '+5%',
      trendUp: true
    },
    {
      label: 'Plots',
      value: properties.filter(p => p.type === 'plot').length,
      icon: LandPlot,
      colorClass: 'bg-emerald-100 text-emerald-600',
      trend: '+2%',
      trendUp: true
    },
    {
      label: 'Rooms',
      value: properties.filter(p => p.type === 'room').length,
      icon: Bed,
      colorClass: 'bg-amber-100 text-amber-600',
      trend: '-1%',
      trendUp: false
    },
    {
      label: 'New Leads',
      value: leads.length,
      icon: Users,
      colorClass: 'bg-rose-100 text-rose-600',
      trend: '+24%',
      trendUp: true
    }
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Dashboard Overview</h2>
          <p className="text-slate-500 text-sm mt-0.5">Summary of your real estate business activity</p>
        </div>
        <Link 
          to="/properties/add" 
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 sm:px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-100"
        >
          <Plus className="w-5 h-5" />
          <span>Add Property</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-6">
        {stats.map((stat, index) => (
          <div key={index} className={index === stats.length - 1 ? 'col-span-2 lg:col-span-1' : 'col-span-1'}>
            <StatsCard {...stat} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Recent Leads - Responsive Display */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">Recent Leads</h3>
            <Link to="/leads" className="text-[11px] sm:text-sm font-semibold text-indigo-600 flex items-center gap-1 group">
              View All 
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          {/* Mobile Leads List */}
          <div className="block sm:hidden divide-y divide-slate-100">
            {leads.slice(0, 5).map((lead) => (
              <div key={lead._id} className="p-5 space-y-2">
                <div className="flex justify-between items-start">
                  <div className="font-bold text-slate-900">{lead.name}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 truncate">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {lead.email}
                </div>
                <Link to="/leads" className="inline-block text-xs font-bold text-indigo-600 pt-1">View Full Details</Link>
              </div>
            ))}
            {leads.length === 0 && (
              <div className="p-8 text-center text-slate-400 text-sm italic">No leads found</div>
            )}
          </div>

          {/* Tablet/Desktop Table View */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Client</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leads.slice(0, 5).map((lead) => (
                  <tr key={lead._id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-6 py-4"><div className="font-semibold text-slate-900">{lead.name}</div></td>
                    <td className="px-6 py-4"><div className="text-sm text-slate-600 truncate max-w-[150px]">{lead.email}</div></td>
                    <td className="px-6 py-4 text-slate-500 text-sm whitespace-nowrap">{new Date(lead.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-right"><Link to="/leads" className="text-indigo-600 font-bold text-sm hover:underline">View</Link></td>
                  </tr>
                ))}
                {leads.length === 0 && (
                  <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400">No leads found</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Property Distribution Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900">Market Trend</h3>
            <div className="p-2 bg-indigo-50 rounded-lg">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
            </div>
          </div>
          
          <div className="space-y-6 flex-1">
            <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-indigo-100">01</div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900">Most Popular</p>
                <p className="text-xs text-slate-500">2BHK Luxury Flats</p>
              </div>
              <span className="text-emerald-500 font-bold text-xs">+18%</span>
            </div>

            <div className="pt-2 space-y-4">
               <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type Distribution</h4>
               <div className="space-y-4">
                 <div className="space-y-1.5">
                   <div className="flex justify-between text-xs font-bold">
                     <span className="text-slate-600">Flats</span>
                     <span className="text-indigo-600">{Math.round((properties.filter(p => p.type === 'flat').length / (properties.length || 1)) * 100)}%</span>
                   </div>
                   <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                     <div 
                      className="h-full bg-indigo-600 rounded-full transition-all duration-1000" 
                      style={{ width: `${(properties.filter(p => p.type === 'flat').length / (properties.length || 1)) * 100}%` }}
                    ></div>
                   </div>
                 </div>
                 <div className="space-y-1.5">
                   <div className="flex justify-between text-xs font-bold">
                     <span className="text-slate-600">Plots</span>
                     <span className="text-emerald-600">{Math.round((properties.filter(p => p.type === 'plot').length / (properties.length || 1)) * 100)}%</span>
                   </div>
                   <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                     <div 
                      className="h-full bg-emerald-500 rounded-full transition-all duration-1000" 
                      style={{ width: `${(properties.filter(p => p.type === 'plot').length / (properties.length || 1)) * 100}%` }}
                    ></div>
                   </div>
                 </div>
                 <div className="space-y-1.5">
                   <div className="flex justify-between text-xs font-bold">
                     <span className="text-slate-600">Rooms</span>
                     <span className="text-amber-600">{Math.round((properties.filter(p => p.type === 'room').length / (properties.length || 1)) * 100)}%</span>
                   </div>
                   <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                     <div 
                      className="h-full bg-amber-500 rounded-full transition-all duration-1000" 
                      style={{ width: `${(properties.filter(p => p.type === 'room').length / (properties.length || 1)) * 100}%` }}
                    ></div>
                   </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
