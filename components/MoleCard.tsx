
import React from 'react';
import { MoleRecord } from '../types';

interface MoleCardProps {
  mole: MoleRecord;
  onClick: (id: string) => void;
}

const MoleCard: React.FC<MoleCardProps> = ({ mole, onClick }) => {
  const statusColors = {
    stable: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    monitoring: 'bg-amber-100 text-amber-700 border-amber-200',
    urgent: 'bg-rose-100 text-rose-700 border-rose-200',
  };

  return (
    <div 
      onClick={() => onClick(mole.id)}
      className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center gap-4 active:scale-95 transition-transform cursor-pointer"
    >
      <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
        <img src={mole.image} alt={mole.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-slate-800 truncate">{mole.name}</h3>
          <span className={`text-[10px] px-2 py-0.5 rounded-full border ${statusColors[mole.status]} uppercase font-bold tracking-wider`}>
            {mole.status}
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-1">{mole.location}</p>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-[10px] text-slate-400">Last: {mole.lastChecked}</span>
          <span className={`text-[10px] font-medium ${mole.changes > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
            {mole.changes > 0 ? '+' : ''}{mole.changes}% change
          </span>
        </div>
      </div>
      <div className="text-slate-300">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
  );
};

export default MoleCard;
