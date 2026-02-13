
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ChevronLeft, 
  Upload, 
  Trash, 
  Image as ImageIcon,
  Save,
  Loader2,
  MapPin,
  CircleDollarSign,
  Maximize,
  Layout,
  FileText,
  Plus
} from 'lucide-react';
import { propertyService } from '../services/api';
import { Property, PropertyType } from '../types';
import Toast, { ToastType } from '../components/Toast';
import Loader from '../components/Loader';

const PropertyForm: React.FC<{ mode: 'add' | 'edit' }> = ({ mode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(mode === 'edit');
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);

  const [formData, setFormData] = useState<Partial<Property>>({
    title: '',
    description: '',
    type: 'flat',
    price: 0,
    location: '',
    area: '',
    bedrooms: 0,
    bathrooms: 0,
    images: [],
    status: 'Available'
  });

  const [imageUrlInput, setImageUrlInput] = useState('');

  useEffect(() => {
    if (mode === 'edit' && id) {
      const fetchProperty = async () => {
        try {
          const data = await propertyService.getById(id);
          setFormData(data);
        } catch (error) {
          setToast({ message: 'Failed to load property data', type: 'error' });
        } finally {
          setInitialLoading(false);
        }
      };
      fetchProperty();
    }
  }, [id, mode]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'bedrooms' || name === 'bathrooms' ? Number(value) : value
    }));
  };

  const addImage = () => {
    if (!imageUrlInput.trim()) return;
    setFormData(prev => ({
      ...prev,
      images: [...(prev.images || []), imageUrlInput]
    }));
    setImageUrlInput('');
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images?.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === 'add') {
        await propertyService.create(formData);
        setToast({ message: 'Property created successfully!', type: 'success' });
      } else if (id) {
        await propertyService.update(id, formData);
        setToast({ message: 'Property updated successfully!', type: 'success' });
      }
      setTimeout(() => navigate('/properties'), 1500);
    } catch (error: any) {
      setToast({ message: error.message || 'Failed to save property', type: 'error' });
      setLoading(false);
    }
  };

  if (initialLoading) return <Loader />;

  return (
    <div className="max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
        <button 
          onClick={() => navigate('/properties')}
          className="p-2 sm:p-2.5 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl transition-all shadow-sm"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight line-clamp-1">
            {mode === 'add' ? 'Add Property' : 'Edit Property'}
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm font-medium">Fill in the details to list your property</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Left Column: Form Fields */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
            <h3 className="flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900">
              <FileText className="w-5 h-5 text-indigo-500" />
              General Information
            </h3>

            <div className="space-y-5">
              <div>
                <label className="block text-[11px] sm:text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Property Title</label>
                <input
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Modern Luxury Apartment"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 transition-all text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-[11px] sm:text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Description</label>
                <textarea
                  name="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Tell us about the property..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 transition-all resize-none text-sm sm:text-base"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] sm:text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Property Type</label>
                  <div className="relative">
                    <Layout className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 transition-all appearance-none cursor-pointer text-sm sm:text-base"
                    >
                      <option value="flat">Flat / Apartment</option>
                      <option value="plot">Plot / Land</option>
                      <option value="room">Room for Rent</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] sm:text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Listing Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 transition-all appearance-none cursor-pointer text-sm sm:text-base"
                  >
                    <option value="Available">Available</option>
                    <option value="Sold">Sold</option>
                    <option value="Rented">Rented</option>
                    <option value="Under Review">Under Review</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-slate-100 space-y-6">
            <h3 className="flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900">
              <MapPin className="w-5 h-5 text-indigo-500" />
              Location & Technicals
            </h3>

            <div className="space-y-5">
              <div>
                <label className="block text-[11px] sm:text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. 123 Main St, New York"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 transition-all text-sm sm:text-base"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] sm:text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Price ($)</label>
                  <div className="relative">
                    <CircleDollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      type="number"
                      name="price"
                      required
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="0.00"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 transition-all text-sm sm:text-base"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] sm:text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Area (Sq Ft)</label>
                  <div className="relative">
                    <Maximize className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      type="text"
                      name="area"
                      required
                      value={formData.area}
                      onChange={handleInputChange}
                      placeholder="e.g. 1500"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 transition-all text-sm sm:text-base"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] sm:text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Bedrooms</label>
                  <input
                    type="number"
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 transition-all text-sm sm:text-base"
                  />
                </div>
                <div>
                  <label className="block text-[11px] sm:text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Bathrooms</label>
                  <input
                    type="number"
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 transition-all text-sm sm:text-base"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Images & Submission */}
        <div className="space-y-6">
          <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
            <h3 className="flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900">
              <ImageIcon className="w-5 h-5 text-indigo-500" />
              Media Gallery
            </h3>
            
            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add image URL..."
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs sm:text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addImage())}
                />
                <button
                  type="button"
                  onClick={addImage}
                  className="p-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100 flex-shrink-0"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-1">
                {formData.images?.map((url, index) => (
                  <div key={index} className="group relative aspect-square rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <img src={url} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1.5 right-1.5 p-1.5 bg-rose-500 text-white rounded-lg opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all hover:bg-rose-600 shadow-lg"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                {(!formData.images || formData.images.length === 0) && (
                  <div className="col-span-2 py-10 flex flex-col items-center justify-center text-slate-300 border-2 border-dashed border-slate-100 rounded-2xl">
                    <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
                    <p className="text-[10px] font-bold uppercase tracking-widest">No images yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> {mode === 'add' ? 'Publish Property' : 'Update Property'}</>}
            </button>
            <button
              type="button"
              onClick={() => navigate('/properties')}
              className="w-full bg-white text-slate-500 hover:text-slate-700 font-bold py-4 rounded-xl transition-all border border-slate-200 hover:bg-slate-50"
            >
              Discard Changes
            </button>
          </div>
        </div>
      </form>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default PropertyForm;
