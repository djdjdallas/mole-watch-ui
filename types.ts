
export interface MoleAnalysis {
  asymmetry: { score: number; label: string };
  border: { score: number; label: string };
  color: { score: number; label: string };
  diameter: { score: number; label: string };
  explanation: string;
}

export interface HistoryPoint {
  date: string;
  changePercent: number;
}

export interface MoleRecord {
  id: string;
  name: string;
  location: string;
  lastChecked: string;
  image: string;
  status: 'stable' | 'monitoring' | 'urgent';
  changes: number;
  analysis?: MoleAnalysis;
  history: HistoryPoint[];
}

export interface UserStats {
  totalMoles: number;
  lastCheckup: string;
  healthScore: number;
  pendingReview: number;
}
