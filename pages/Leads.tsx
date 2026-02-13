
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Mail, 
  Phone, 
  Trash2, 
  Calendar,
  Search,
  Download,
  X,
  Send,
  Loader2,
  MessageSquare
} from 'lucide-react';
import { leadService } from '../services/api';
import { Lead } from '../types';
import Loader from '../components/Loader';
import Toast, { ToastType } from '../components/Toast';

const Leads: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>(null);
  
  // Reply Modal State
  const [replyingTo, setReplyingTo] = useState<Lead | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [isSending, setIsSending] = useState(false);

  const fetchLeads = async () => {
    try {
      const data = await leadService.getAll();
      setLeads(data || []);
    } catch (error) {
      setToast({ message: 'Failed to fetch leads', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this contact lead?')) return;
    try {
      await leadService.delete(id);
      setLeads(prev => prev.filter(l => l._id !== id));
      setToast({ message: 'Lead deleted successfully', type: 'success' });
    } catch (error) {
      setToast({ message: 'Failed to delete lead', type: 'error' });
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyMessage.trim()) return;

    setIsSending(true);
    // Simulate API call for sending email
    setTimeout(() => {
      setIsSending(false);
      setToast({ message: `Reply sent successfully to ${replyingTo?.email}`, type: 'success' });
      setReplyingTo(null);
      setReplyMessage('');
    }, 1500);
  };

  const filteredLeads = (leads || []).filter(l => {
    const name = l.name || '';
    const email = l.email || '';
    const phone = l.phone || '';
    const searchLower = (search || '').toLowerCase();
    
    return name.toLowerCase().includes(searchLower) ||
           email.toLowerCase().includes(searchLower) ||
           phone.includes(search);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Customer Inquiries</h2>
          <p className="text-slate-500 text-sm mt-0.5">Manage and respond to potential clients</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 sm:flex-none">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search leads..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm w-full sm:w-64 shadow-sm"
            />
          </div>
          <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-50 transition-all shadow-sm">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
          {filteredLeads.map((lead) => (
            <div key={lead._id} className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col group hover:shadow-xl hover:shadow-indigo-50/50 transition-all duration-300">
              <div className="p-5 sm:p-6 flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-50 rounded-xl sm:rounded-2xl flex items-center justify-center text-indigo-600 font-bold text-lg sm:text-xl">
                    {(lead.name || 'U').charAt(0).toUpperCase()}
                  </div>
                  <button 
                    onClick={() => handleDelete(lead._id)}
                    className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-0.5 sm:mb-1">{lead.name || 'Unknown'}</h3>
                <div className="flex items-center gap-1.5 text-[10px] sm:text-xs text-slate-400 font-bold uppercase tracking-wider mb-4">
                  <Calendar className="w-3 h-3" />
                  {lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : 'Unknown Date'}
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-3 text-slate-600 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                    <Mail className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-medium truncate">{lead.email || 'No Email'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                    <Phone className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-medium">{lead.phone || 'No Phone'}</span>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute -top-2.5 left-4 px-2 bg-white text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Inquiry
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-slate-600 text-xs sm:text-sm italic leading-relaxed min-h-[80px]">
                    "{lead.message || 'No message provided.'}"
                  </div>
                </div>
              </div>
              
              <div className="px-5 py-4 sm:px-6 sm:py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                  Active
                </span>
                <button 
                  onClick={() => setReplyingTo(lead)}
                  className="text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Reply Now
                </button>
              </div>
            </div>
          ))}

          {filteredLeads.length === 0 && (
            <div className="col-span-full py-20 bg-white rounded-3xl border-2 border-dashed border-slate-100 flex flex-col items-center justify-center text-center">
              <Users className="w-12 h-12 text-slate-200 mb-4" />
              <h3 className="text-lg font-bold text-slate-900">No leads found</h3>
              <p className="text-slate-500 text-sm mt-1">Try adjusting your search criteria.</p>
            </div>
          )}
        </div>
      )}

      {/* Reply Modal - Optimized for Mobile */}
      {replyingTo && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setReplyingTo(null)}
          ></div>
          <div className="relative bg-white w-full max-w-xl rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom sm:slide-in-from-top-4 duration-300">
            <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">Respond to Inquiry</h3>
              <button 
                onClick={() => setReplyingTo(null)}
                className="p-2 text-slate-400 hover:text-slate-600 bg-slate-50 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSendReply} className="p-5 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto custom-scrollbar">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Send to</label>
                <div className="flex items-center gap-2.5 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 text-xs sm:text-sm font-semibold truncate">
                  <Mail className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                  {replyingTo.name || 'Unknown'} ({replyingTo.email || 'No email'})
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Your message</label>
                <textarea
                  required
                  autoFocus
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder={`Write your response to ${(replyingTo.name || 'Customer').split(' ')[0]}...`}
                  className="w-full h-40 sm:h-48 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 text-sm sm:text-base resize-none transition-all placeholder:text-slate-400"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={isSending || !replyMessage.trim()}
                  className="flex-[2] bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2 group"
                >
                  {isSending ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      Send Email
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setReplyingTo(null)}
                  className="flex-1 px-6 py-4 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-all border border-slate-100"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
};

export default Leads;
