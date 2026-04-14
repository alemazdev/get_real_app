export interface UserSettings {
  sex: 'M' | 'F';
  age: number;
  height: number;
  weight: number;
  activityLevel: number;
  useNEAT: boolean;
  useTEF: boolean;
  neat: number;
  tef: number;
}

export interface Exercise {
  id: string;
  name: string;
  met: number;
}

export interface DailyRecord {
  id: string;
  date: string;
  exercise: string;
  hours: number;
  minutes: number;
  caloriesIntake: number;
  tmb: number;
  neat: number;
  exerciseExpenditure: number;
  tef: number;
  totalExpenditure: number;
  balance: number;
}

export interface AppData {
  userId: string;
  settings: UserSettings;
  records: DailyRecord[];
  lastUpdated: string;
}
