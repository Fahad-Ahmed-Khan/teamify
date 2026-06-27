// Task Status Metric
interface TaskStat {
  name: string;
  value: number;
}

// Team Member Stat
interface TeamStat {
  _id: string;
  name: string;
  assigned: number;
  completed: number;
}

// Daily Activity
interface DailyActivity {
  date: string; // YYYY-MM-DD format
  created: number;
  completed: number;
}

// API Response Structure
export interface AnalyticsData {
  taskStats: TaskStat[];
  teamStats: TeamStat[];
  activityTimeline: DailyActivity[];
}

export interface ApiResponse {
  success: boolean;
  data: AnalyticsData;
}
