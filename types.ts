
export enum FitnessGoal {
  WeightLoss = 'Weight Loss',
  MuscleGain = 'Muscle Gain',
  Endurance = 'Endurance',
  Flexibility = 'Flexibility',
  GeneralFitness = 'General Fitness'
}

export enum FitnessLevel {
  Beginner = 'Beginner',
  Intermediate = 'Intermediate',
  Advanced = 'Advanced'
}

export interface WorkoutInput {
  goal: FitnessGoal;
  timeAvailable: number; // in minutes
  level: FitnessLevel;
}

export interface Exercise {
  name: string;
  repsOrTime: string;
  sets: number | string;
  rest: string;
  description: string;
}

export interface WorkoutSection {
  title: string;
  duration: string;
  exercises: Exercise[];
}

export interface WorkoutPlan {
  workoutName: string;
  totalDuration: string;
  intensity: string;
  overview: string;
  sections: WorkoutSection[];
}
