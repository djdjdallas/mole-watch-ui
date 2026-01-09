
export interface MoleRecord {
  id: string;
  name: string;
  location: string;
  lastChecked: string;
  image: string;
  status: 'stable' | 'monitoring' | 'urgent';
  changes: number; // percentage change
}

export interface UserStats {
  totalMoles: number;
  lastCheckup: string;
  healthScore: number;
  pendingReview: number;
}
