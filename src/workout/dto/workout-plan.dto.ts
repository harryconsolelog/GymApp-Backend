import { WorkoutDayDto } from './workout-day.dto';

export class WorkoutPlanDto {
  id: number;
  name: string;
  advice?: string;
  days?: WorkoutDayDto[];
  createdAt: Date;
  updatedAt: Date;
}

