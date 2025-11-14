export interface Habit {
  id: string;
  title: string;
  icon: string;
  completed: boolean;
  category: 'wellness' | 'mindfulness' | 'physical' | 'social';
  color?: string;
}

export interface PetState {
  name: string; // Nome personalizável pelo usuário
  mood: 'happy' | 'neutral' | 'excited' | 'sleepy';
  energy: number;
  level: number;
  color: string;
  accessories?: {
    hat?: string;
    glasses?: string;
    outfit?: string;
    flower?: string; // Florzinha para abraçar
  };
  currentAdventure?: 'sky' | 'forest' | 'beach' | 'home';
}

export interface UserProgress {
  streak: number;
  todayCompleted: number;
  totalHabits: number;
  weeklyProgress: number[];
  bestDay?: string;
  completionRate?: number;
}

export interface WellnessMission {
  id: string;
  title: string;
  description: string;
  icon: string;
  duration: string;
  completed: boolean;
  type: 'breathing' | 'gratitude' | 'mindfulness' | 'stretch' | 'walk';
}

export interface WeeklyHabitData {
  habitId: string;
  habitName: string;
  color: string;
  days: boolean[]; // 7 dias da semana
}

// Tipos para o Quiz
export interface QuizQuestion {
  id: number;
  question: string;
  type: 'multiple' | 'open';
  options?: {
    id: string;
    text: string;
    emoji: string;
  }[];
  placeholder?: string;
}

export interface QuizAnswer {
  questionId: number;
  type: 'multiple' | 'open';
  value: string;
  emoji?: string;
}

export interface AIAnalysis {
  summary: string;
  emotionalState: string;
  mainGoal: string;
  recommendedHabits: {
    id: string;
    title: string;
    description: string;
    icon: string;
    locked: boolean;
  }[];
}
