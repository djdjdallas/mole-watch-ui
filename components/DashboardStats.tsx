
import React from 'react';
import { UserStats } from '../types';

interface DashboardStatsProps {
  stats: UserStats;
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 gap-4 my-6">
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.323l3.945 1.183a1 1 0 01.69 1.258l-1.423 4.743a1 1 0 01-1.183.69L11 11.01V12a1 1 0 11-2 0v-1l-2.029.608a1 1 0 01-1.183-.69L4.365 6.274a1 1 0 01.69-1.258L9 3.832V3a1 1 0 011-1zM9.544 5.864l-3.328 1 1.05 3.5 3.328-1-1.05-3.5zm1.912.574l1.05 3.5 3.328-1-1.05-3.5-3.328 1z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="text-xs font-medium text-slate-500">Total Moles</span>
        </div>
        <div className="flex items-end gap-2">
          <span className="text-2xl font-bold text-slate-800">{stats.totalMoles}</span>
          <span className="text-xs text-emerald-500 font-medium mb-1">+2 new</span>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="text-xs font-medium text-slate-500">Reviews</span>
        </div>
        <div className="flex items-end gap-2">
          <span className="text-2xl font-bold text-slate-800">{stats.pendingReview}</span>
          <span className="text-xs text-rose-500 font-medium mb-1">Critical</span>
        </div>
      </div>
    </div>
  );
};

export default DashboardStats;
