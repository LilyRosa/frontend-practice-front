export interface DailyRoutineCreate {
  activity: string;
}

export interface DailyRoutineUpdate {
  activity: string;
  activityDone: boolean;
}

export interface DailyRoutineOutput {
  id: number;
  activity: string;
  activityDone: boolean;
}
