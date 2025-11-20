
import { Exercise, Badge } from './types';

export const APP_NAME = "FaceGym Acrobat";

export const SAMPLE_EXERCISES: Exercise[] = [
  {
    id: 'ex_1',
    name: "The Cheek Lifter",
    description: "Open your mouth in an 'O' shape, position your upper lip over your teeth, smile to lift cheek muscles up, put your fingers lightly on cheeks, release muscles to lower them, and repeat.",
    durationSeconds: 45,
    gifUrl: "https://picsum.photos/400/300?random=1",
    targetArea: 'cheeks',
    difficulty: 'Beginner'
  },
  {
    id: 'ex_2',
    name: "Jawline Sculptor",
    description: "Tilt your head back looking at the ceiling. Push your lower jaw forward until you feel a stretch under the chin. Hold for 10 seconds, relax, and repeat.",
    durationSeconds: 60,
    gifUrl: "https://picsum.photos/400/300?random=2",
    targetArea: 'jawline',
    difficulty: 'Intermediate'
  },
  {
    id: 'ex_3',
    name: "The Giraffe Neck",
    description: "Look straight ahead. Place your finger tips at the bottom of your neck and lightly stroke the skin downwards with your head tilted back. Bring your head back down to your chest and repeat.",
    durationSeconds: 45,
    gifUrl: "https://picsum.photos/400/300?random=3",
    targetArea: 'neck',
    difficulty: 'Advanced'
  },
  {
    id: 'ex_4',
    name: "Eye Opener Binoculars",
    description: "Place your hands on your eyebrows/cheeks creating a binocular shape. Lift your eyebrows without wrinkling your forehead, then squint. Relax and repeat.",
    durationSeconds: 30,
    gifUrl: "https://picsum.photos/400/300?random=4",
    targetArea: 'eyes',
    difficulty: 'Intermediate'
  }
];

export const GYMNASTICS_THEME = {
  primary: 'from-indigo-600 to-purple-600',
  secondary: 'from-pink-500 to-rose-500',
  dark: 'bg-slate-900',
  card: 'bg-slate-800/50 backdrop-blur-md border-slate-700'
};

export const BADGES: Badge[] = [
    { 
      id: 'first_step', 
      name: 'First Step', 
      iconId: 'footprints', 
      description: 'Completed your first exercise', 
      requirement: '1 workout',
      threshold: 1,
      type: 'workout'
    },
    { 
      id: 'on_fire', 
      name: 'On Fire', 
      iconId: 'flame', 
      description: 'Completed 3 workouts', 
      requirement: '3 workouts',
      threshold: 3,
      type: 'workout'
    },
    { 
      id: 'nutritionist', 
      name: 'Nutritionist', 
      iconId: 'apple', 
      description: 'Logged 5 meals', 
      requirement: '5 meals',
      threshold: 5,
      type: 'meal'
    },
    { 
      id: 'master', 
      name: 'Face Master', 
      iconId: 'trophy', 
      description: 'Completed 10 workouts', 
      requirement: '10 workouts',
      threshold: 10,
      type: 'workout'
    }
];
