
import React, { useState, useEffect } from 'react';
import { propertyService } from '../services/api';

const StatusIndicator: React.FC = () => {
  const [status, setStatus] = useState<'connected' | 'disconnected'>('disconnected');
  const [loading, setLoading] = useState(true);

  const checkStatus = async () => {
    try {
      await propertyService.getAll();
      setStatus('connected');
    } catch (error) {
      setStatus('disconnected');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkStatus();
    const interval = setInterval(checkStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-full shadow-sm">
      <div className={`w-2.5 h-2.5 rounded-full ${status === 'connected' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.5)]'} transition-colors duration-500`}></div>
      <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
        {loading ? 'Checking...' : status}
      </span>
    </div>
  );
};

export default StatusIndicator;
