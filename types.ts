
export enum PipState {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE'
}

export interface LogEntry {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'warning';
}

export interface VideoProps {
  url: string;
  onPipChange: (state: PipState) => void;
}
