import { create } from 'zustand';
import { Book, UserStats, ReadingSession } from '../types/book';

interface BookState {
  books: Book[];
  stats: UserStats;
  profileImage?: string;
  addBook: (title: string, author: string, totalPages: number) => void;
  updateProgress: (bookId: string, page: number) => void;
  addSession: (bookId: string, session: Omit<ReadingSession, 'id' | 'date'>) => void;
  updateProfileImage: (uri: string) => void;
}

const INITIAL_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    totalPages: 163,
    currentPage: 85,
    status: 'reading',
    createdAt: new Date().toISOString(),
    sessions: [
      { id: 's1', date: new Date().toISOString(), durationSeconds: 1200, pagesRead: 25 },
      { id: 's2', date: new Date().toISOString(), durationSeconds: 900, pagesRead: 15 },
    ],
  },
  {
    id: '2',
    title: 'Leo Africanus',
    author: 'Amin Maalouf',
    totalPages: 360,
    currentPage: 360,
    status: 'completed',
    createdAt: new Date().toISOString(),
    sessions: [
      { id: 's3', date: new Date().toISOString(), durationSeconds: 3600, pagesRead: 100 },
    ],
  },
  {
    id: '3',
    title: 'A House in Fez',
    author: 'Suzanna Clarke',
    totalPages: 280,
    currentPage: 0,
    status: 'to-read',
    createdAt: new Date().toISOString(),
    sessions: [],
  },
];

const INITIAL_STATS: UserStats = {
  totalMinutes: 95,
  booksCompleted: 1,
  streakDays: 5,
};

export const useBookStore = create<BookState>((set) => ({
  books: INITIAL_BOOKS,
  stats: INITIAL_STATS,
  profileImage: undefined,

  addBook: (title, author, totalPages) => {
    const newBook: Book = {
      id: Math.random().toString(),
      title,
      author,
      totalPages,
      currentPage: 0,
      status: 'to-read',
      createdAt: new Date().toISOString(),
      sessions: [],
    };
    set((state) => ({ books: [...state.books, newBook] }));
  },

  updateProgress: (bookId, page) => {
    set((state) => ({
      books: state.books.map((book) => {
        if (book.id !== bookId) return book;
        const currentPage = Math.min(book.totalPages, Math.max(0, page));
        const status: Book['status'] = currentPage === book.totalPages ? 'completed' : currentPage > 0 ? 'reading' : 'to-read';
        return { ...book, currentPage, status };
      }),
    }));
  },

  addSession: (bookId, sessionData) => {
    set((state) => {
      const newSession: ReadingSession = {
        id: Math.random().toString(),
        date: new Date().toISOString(),
        ...sessionData,
      };

      const updatedBooks = state.books.map((book) => {
        if (book.id !== bookId) return book;
        const currentPage = Math.min(book.totalPages, book.currentPage + sessionData.pagesRead);
        const status: Book['status'] = currentPage === book.totalPages ? 'completed' : 'reading';
        return {
          ...book,
          currentPage,
          status,
          sessions: [...book.sessions, newSession],
        };
      });

      const additionalMinutes = Math.round(sessionData.durationSeconds / 60);
      const isBookNowCompleted = updatedBooks.find((b) => b.id === bookId)?.status === 'completed' &&
                                  state.books.find((b) => b.id === bookId)?.status !== 'completed';

      return {
        books: updatedBooks,
        stats: {
          ...state.stats,
          totalMinutes: state.stats.totalMinutes + additionalMinutes,
          booksCompleted: state.stats.booksCompleted + (isBookNowCompleted ? 1 : 0),
        },
      };
    });
  },

  updateProfileImage: (uri) => {
    set({ profileImage: uri });
  },
}));
