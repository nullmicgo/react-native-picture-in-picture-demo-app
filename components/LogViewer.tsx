
import React from 'react';
import { LogEntry } from '../types';

interface LogViewerProps {
  logs: LogEntry[];
}

const LogViewer: React.FC<LogViewerProps> = ({ logs }) => {
  return (
    <div className="flex flex-col h-48 w-full bg-black/80 border-t border-white/10 p-4 overflow-y-auto scrollbar-hide">
      <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-2 font-bold">Analytics Engine Logs</div>
      <div className="space-y-1">
        {logs.map((log, i) => (
          <div key={i} className="text-xs font-mono flex gap-3">
            <span className="text-gray-600">[{log.timestamp}]</span>
            <span className={log.type === 'success' ? 'text-green-400' : 'text-blue-400'}>
              {log.message}
            </span>
          </div>
        ))}
        {logs.length === 0 && <div className="text-gray-700 italic text-xs">Waiting for events...</div>}
      </div>
    </div>
  );
};

export default LogViewer;
