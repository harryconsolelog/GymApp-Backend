import { ExerciseDto } from './exercise.dto';

export class WorkoutDayDto {
  id: number;
  workoutPlanId: number;
  dayNumber: number;
  muscleGroup?: string;
  exercises?: ExerciseDto[];
  createdAt: Date;
  updatedAt: Date;
}

