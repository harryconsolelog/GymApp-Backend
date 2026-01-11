import { IsString, IsArray, IsNotEmpty } from 'class-validator';

export class CreateAvailabilityDto {
  @IsString()
  @IsNotEmpty()
  sessionName: string;

  @IsString()
  @IsNotEmpty()
  startTime: string; // e.g., "11:30 AM"

  @IsString()
  @IsNotEmpty()
  endTime: string; // e.g., "11:45 AM"

  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  dates: string[]; // Array of date strings (ISO format or custom format)
}

