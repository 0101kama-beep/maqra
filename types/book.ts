export interface ReadingSession {
  id: string;
  date: string; // ISO String
  durationSeconds: number;
  pagesRead: number;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  totalPages: number;
  currentPage: number;
  coverImage?: string; // URI or base64 or file path
  category?: string;
  notes?: string;
  sessions: ReadingSession[];
  status: 'reading' | 'completed' | 'to-read';
  createdAt: string;
}

export interface UserStats {
  totalMinutes: number;
  booksCompleted: number;
  streakDays: number;
  lastActiveDate?: string;
}
