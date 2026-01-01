
import React from 'react';
import { PipState } from '../types';
import { COLORS } from '../constants';

interface StatusBannerProps {
  state: PipState;
}

const StatusBanner: React.FC<StatusBannerProps> = ({ state }) => {
  const isActive = state === PipState.ACTIVE;
  const colorClass = isActive ? COLORS.ACTIVE : COLORS.INACTIVE;

  return (
    <div className={`absolute top-6 left-1/2 -translate-x-1/2 z-50 px-8 py-3 rounded-full border backdrop-blur-md transition-all duration-500 shadow-2xl ${colorClass}`}>
      <div className="flex items-center gap-3">
        <div className={`w-2.5 h-2.5 rounded-full animate-pulse ${isActive ? 'bg-green-400' : 'bg-gray-500'}`} />
        <span className="font-bold text-sm tracking-widest uppercase">
          PiP Mode: {state}
        </span>
      </div>
    </div>
  );
};

export default StatusBanner;
