interface DayResumeCreate {
  state: string;
  description: string;
  date: Date;
}

interface DayResumeOutput {
  id: number;
  state: string;
  description: string;
  date: Date;
}
