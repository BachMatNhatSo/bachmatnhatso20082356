
import React from 'react';
import { CharacterStat, StatType } from '../../types';

interface StatDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  stat: (CharacterStat & { name: string }) | null;
  ownerName: string;
}

const getStatTheme = (type: StatType | undefined): { border: string; shadow: string; bg: string; text: string; headerBorder: string; } => {
  switch (type) {
    case StatType.GOOD: return { 
        bg: 'bg-green-900/20 backdrop-blur-md', 
        border: 'border-green-500', 
        shadow: 'shadow-[0_0_25px_rgba(74,222,128,0.5)]',
        text: 'text-green-300',
        headerBorder: 'border-green-500/30'
    };
    case StatType.BAD: return { 
        bg: 'bg-red-900/20 backdrop-blur-md', 
        border: 'border-red-500', 
        shadow: 'shadow-[0_0_25px_rgba(239,68,68,0.5)]',
        text: 'text-red-300',
        headerBorder: 'border-red-500/30'
    };
    case StatType.INJURY: return { 
        bg: 'bg-orange-900/20 backdrop-blur-md', 
        border: 'border-orange-500', 
        shadow: 'shadow-[0_0_25px_rgba(249,115,22,0.5)]',
        text: 'text-orange-300',
        headerBorder: 'border-orange-500/30'
    };
    case StatType.NSFW: return { 
        bg: 'bg-pink-900/20 backdrop-blur-md', 
        border: 'border-pink-500', 
        shadow: 'shadow-[0_0_25px_rgba(236,72,153,0.5)]',
        text: 'text-pink-300',
        headerBorder: 'border-pink-500/30'
    };
    case StatType.SPECIAL: return { 
        bg: 'bg-violet-950/20 backdrop-blur-md', 
        border: 'border-violet-500', 
        shadow: 'shadow-[0_0_25px_rgba(139,92,246,0.5)]',
        text: 'text-violet-300',
        headerBorder: 'border-violet-500/30'
    };
    case StatType.NEUTRAL:
    default:
        return { 
            bg: 'bg-gray-900/20 backdrop-blur-md', 
            border: 'border-gray-500', 
            shadow: 'shadow-[0_0_25px_rgba(156,163,175,0.4)]',
            text: 'text-gray-300',
            headerBorder: 'border-gray-500/30'
        };
  }
};

const DetailRow: React.FC<{ label: string; value: string | number | undefined }> = ({ label, value }) => {
    if (!value && value !== 0) return null;
    return (
        <div>
            <p className="text-sm font-semibold text-[#a08cb6] mb-1">{label}</p>
            <p className="text-base text-white bg-black/20 p-3 rounded-md">{String(value)}</p>
        </div>
    );
};


const StatDetailModal: React.FC<StatDetailModalProps> = ({ isOpen, onClose, stat, ownerName }) => {
  if (!isOpen || !stat) return null;

  const theme = getStatTheme(stat.type);
  const title = `Trạng thái của ${ownerName}`;
  const durationText = stat.duration ? `${stat.duration} lượt` : 'Vĩnh viễn';

  return (
     <div 
      className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4"
      onClick={onClose}
    >
      <div 
        className={`rounded-2xl w-full max-w-md mx-auto border transform transition-all duration-300 ease-out scale-95 animate-scale-in ${theme.bg} ${theme.border} ${theme.shadow}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`flex justify-between items-center p-6 border-b ${theme.headerBorder}`}>
          <h2 className="text-2xl font-bold text-white font-rajdhani">{title}</h2>
          <button 
            onClick={onClose}
            className="text-[#a08cb6] hover:text-white transition-colors rounded-full p-2 -mr-2 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Đóng"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6">
            <div className="space-y-4">
                <div className={`p-4 rounded-lg bg-black/20`}>
                <h3 className={`text-2xl font-bold font-rajdhani ${theme.text}`}>{stat.name}</h3>
                </div>
                
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                    <DetailRow label="Mô tả" value={stat.description} />
                    <DetailRow label="Ảnh hưởng" value={stat.effect} />
                    <DetailRow label="Nguồn gốc" value={stat.source} />
                    <DetailRow label="Cách chữa trị" value={stat.cure} />
                    <DetailRow label="Thời gian" value={durationText} />
                </div>
            </div>
        </div>
      </div>
       <style>{`
        @keyframes scale-in {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out forwards;
        }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #633aab; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background-color: #e02585; }
      `}</style>
    </div>
  );
};

export default StatDetailModal;
