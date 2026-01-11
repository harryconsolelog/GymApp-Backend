import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { WorkoutService } from './workout.service';
import { WorkoutPlanDto } from './dto/workout-plan.dto';
import { CreateWorkoutPlanDto } from './dto/create-workout-plan.dto';

@Controller('workouts')
export class WorkoutController {
  private readonly logger = new Logger(WorkoutController.name);

  constructor(private readonly workoutService: WorkoutService) {}

  @Get()
  async getWorkoutList(): Promise<WorkoutPlanDto[]> {
    this.logger.log('GET /api/workouts');
    return await this.workoutService.findAllWorkoutPlans();
  }

  @Get(':id')
  async getWorkoutById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<WorkoutPlanDto | null> {
    this.logger.log(`GET /api/workouts/${id}`);
    return await this.workoutService.findWorkoutPlanById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createWorkoutPlan(
    @Body() createDto: CreateWorkoutPlanDto,
  ): Promise<WorkoutPlanDto> {
    this.logger.log('POST /api/workouts');
    return await this.workoutService.createWorkoutPlan(createDto);
  }

  @Put(':id')
  async updateWorkoutPlan(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDto: CreateWorkoutPlanDto,
  ): Promise<WorkoutPlanDto> {
    this.logger.log(`PUT /api/workouts/${id}`);
    return await this.workoutService.updateWorkoutPlan(id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteWorkoutPlan(@Param('id', ParseIntPipe) id: number): Promise<void> {
    this.logger.log(`DELETE /api/workouts/${id}`);
    await this.workoutService.deleteWorkoutPlan(id);
  }
}

