import { IsString, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateWorkoutDayDto } from './create-workout-day.dto';

export class CreateWorkoutPlanDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  advice?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateWorkoutDayDto)
  days: CreateWorkoutDayDto[];
}

