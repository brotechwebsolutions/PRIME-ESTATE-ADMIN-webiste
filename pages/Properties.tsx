
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  MapPin,
  Home,
  ChevronRight,
  DollarSign
} from 'lucide-react';
import { propertyService } from '../services/api';
import { Property, PropertyType } from '../types';
import Loader from '../components/Loader';
import Toast, { ToastType } from '../components/Toast';

const Properties: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<PropertyType | 'all'>('all');
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const fetchProperties = async () => {
    try {
      const data = await propertyService.getAll();
      setProperties(data || []);
    } catch (error) {
      setToast({ message: 'Failed to fetch properties', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this property? This action cannot be undone.')) return;

    try {
      await propertyService.delete(id);
      setProperties(prev => prev.filter(p => p._id !== id));
      setToast({ message: 'Property deleted successfully', type: 'success' });
    } catch (error) {
      setToast({ message: 'Failed to delete property', type: 'error' });
    }
  };

  const filteredProperties = (properties || []).filter(p => {
    const title = p.title || '';
    const location = p.location || '';
    const searchLower = (search || '').toLowerCase();
    
    const matchesSearch = title.toLowerCase().includes(searchLower) || 
                         location.toLowerCase().includes(searchLower);
    const matchesType = typeFilter === 'all' || p.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row flex-1 items-stretch sm:items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search properties..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as any)}
              className="w-full sm:w-auto pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm appearance-none cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="flat">Flats</option>
              <option value="plot">Plots</option>
              <option value="room">Rooms</option>
            </select>
          </div>
        </div>
        <Link 
          to="/properties/add" 
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-100"
        >
          <Plus className="w-5 h-5" />
          <span>Add Property</span>
        </Link>
      </div>

      {/* Content Section */}
      {loading ? (
        <Loader />
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden lg:block bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">Property Details</th>
                    <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-5 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredProperties.map((property) => (
                    <tr key={property._id} className="group hover:bg-slate-50/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200">
                            {property.images && property.images.length > 0 ? (
                              <img src={property.images[0]} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-300"><Home className="w-6 h-6" /></div>
                            )}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 line-clamp-1">{property.title}</div>
                            <div className="flex items-center gap-1 text-xs text-slate-500"><MapPin className="w-3 h-3" />{property.location}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${property.type === 'flat' ? 'bg-indigo-100 text-indigo-700' : property.type === 'plot' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                          {property.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-900">${(property.price || 0).toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${property.status === 'Available' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                          {property.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <Link to={`/properties/edit/${property._id}`} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Edit2 className="w-4 h-4 inline" /></Link>
                        <button onClick={() => handleDelete(property._id)} className="p-2 text-slate-400 hover:text-rose-600 transition-colors"><Trash2 className="w-4 h-4 inline" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProperties.map((property) => (
              <div key={property._id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200">
                    {property.images && property.images.length > 0 ? (
                      <img src={property.images[0]} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-300"><Home className="w-8 h-8" /></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase ${property.type === 'flat' ? 'bg-indigo-100 text-indigo-700' : property.type === 'plot' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {property.type}
                      </span>
                      <span className="text-sm font-bold text-indigo-600">${(property.price || 0).toLocaleString()}</span>
                    </div>
                    <h4 className="font-bold text-slate-900 mt-1 line-clamp-1">{property.title}</h4>
                    <p className="flex items-center gap-1 text-xs text-slate-500 mt-1"><MapPin className="w-3 h-3 flex-shrink-0" /> <span className="truncate">{property.location}</span></p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${property.status === 'Available' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                    {property.status}
                  </span>
                  <div className="flex gap-2">
                    <Link to={`/properties/edit/${property._id}`} className="p-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors border border-slate-200"><Edit2 className="w-4 h-4" /></Link>
                    <button onClick={() => handleDelete(property._id)} className="p-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-rose-50 hover:text-rose-600 transition-colors border border-slate-200"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <div className="py-20 text-center bg-white rounded-2xl border-2 border-dashed border-slate-100">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 mx-auto"><Search className="w-8 h-8 text-slate-300" /></div>
              <h4 className="text-lg font-bold text-slate-900">No properties found</h4>
              <p className="text-slate-500 mt-1">Try adjusting your search or filters.</p>
            </div>
          )}
        </>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default Properties;
