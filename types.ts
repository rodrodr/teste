
export interface SessionContent {
  title: string;
  points: string[];
}

export interface Session {
  id: number;
  title: string;
  date: string;
  duration: string;
  objectives: string[];
  contents: SessionContent[];
}
