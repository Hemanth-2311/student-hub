export type YearKey = '1' | '2' | '3' | '4' | 'grad';
export type BranchKey = 'CSE' | 'IT' | 'ECE' | 'EEE' | 'ME' | 'CE' | 'AI/ML' | 'Other';
export type TabKey = 'home' | 'subjects' | 'offers' | 'jobs' | 'profile';
export type JobStatus = 'Saved' | 'Applied' | 'Interview' | 'Offer';

export interface SubjectItem {
  id: string;
  name: string;
  notes: string;
  checklist: { id: string; text: string; done: boolean }[];
}

export type ActivityCategory = 'study' | 'prep' | 'placement';

export interface ActivityEvent {
  id: string;
  category: ActivityCategory;
  label: string;
  detail: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
}

export interface TaskItem {
  id: string;
  title: string;
  dueDate: string; // YYYY-MM-DD
  kind: 'exam' | 'deadline' | 'study' | 'application';
  done: boolean;
  autoCompleted?: boolean;
}

export interface TimetableSlot {
  id: string;
  day: string;
  time: string;
  label: string;
}

export interface JobItem {
  id: string;
  company: string;
  role: string;
  link: string;
  status: JobStatus;
  notes: string;
  saved: boolean;
  updatedAt: string;
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  summary: string;
  education: string;
  skills: string;
  projects: string;
  experience: string;
  achievements: string;
  template: 'classic' | 'modern' | 'compact';
}

export interface TestAttempt {
  id: string;
  quizId: string;
  title: string;
  track: 'Aptitude & Reasoning' | 'Skill-wise' | 'Drive Mocks';
  score: number;
  total: number;
  pct: number;
  date: string; // YYYY-MM-DD
}

export interface AppState {
  onboarded: boolean;
  name: string;
  year: YearKey;
  branch: BranchKey;
  theme: 'dark' | 'light';
  subjects: SubjectItem[];
  tasks: TaskItem[];
  timetable: TimetableSlot[];
  quickNotes: string;
  streak: {
    count: number;
    freezes: number; // 0..2, earn 1 per 7 days
    lastActiveDate: string; // YYYY-MM-DD
    weekDots: string[]; // array of YYYY-MM-DD completed
    focusMinutesToday: number;
  };
  coursesFinished: number;
  savedOffers: string[];
  savedNews: string[];
  readNews: string[];
  jobs: JobItem[];
  checkedInterviews: string[];
  checkedResume: string[];
  checkedProfiles: string[];
  checkedSkills: Record<string, string[]>;
  checkedCompanySkills: Record<string, string[]>;
  testHistory: TestAttempt[];
  activityLog: ActivityEvent[];
  autoTrackTasks: boolean;
  resume: ResumeData;
  seenDots: {
    offers: boolean;
    jobs: boolean;
  };
}

export interface AuthSession {
  access_token: string;
  refresh_token: string;
  user: {
    id: string;
    email: string;
  };
}
