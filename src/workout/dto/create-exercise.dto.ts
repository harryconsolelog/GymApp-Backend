import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateExerciseDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsNumber()
  sets?: number;

  @IsOptional()
  @IsString()
  reps?: string;
}

