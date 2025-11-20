
export enum AppTab {
  DASHBOARD = 'dashboard',
  WORKOUT = 'workout',
  ANALYSIS = 'analysis',
  COACH = 'coach',
  STUDIO = 'studio', // For Veo and Image Editing
  DIET_SEARCH = 'diet_search'
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  durationSeconds: number;
  gifUrl: string;
  targetArea: 'cheeks' | 'jawline' | 'eyes' | 'neck';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  sources?: Array<{ title: string; uri: string }>;
}

export interface GeneratedMedia {
  type: 'video' | 'image';
  url: string;
  prompt: string;
}

export interface AnalysisResult {
  faceShape: string;
  faceFatPercentage: string;
  areasToFocus: string[];
  recommendedRoutine: string[];
  tips: string;
}

export interface WorkoutLog {
  id: string;
  date: number;
  exerciseName: string;
  duration: number;
}

export interface MealLog {
  id: string;
  date: number;
  description: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export interface Badge {
  id: string;
  name: string;
  iconId: string;
  description: string;
  requirement: string;
  threshold: number; // e.g., 5 workouts
  type: 'workout' | 'meal' | 'streak';
}