import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { WorkoutPlanDto } from './dto/workout-plan.dto';
import { CreateWorkoutPlanDto } from './dto/create-workout-plan.dto';

@Injectable()
export class WorkoutService {
  constructor(private prisma: PrismaService) {}

  async findAllWorkoutPlans(): Promise<WorkoutPlanDto[]> {
    return await this.prisma.workoutPlan.findMany({
      include: {
        days: {
          include: {
            exercises: true,
          },
          orderBy: {
            dayNumber: 'asc',
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findWorkoutPlanById(id: number): Promise<WorkoutPlanDto | null> {
    return await this.prisma.workoutPlan.findUnique({
      where: { id },
      include: {
        days: {
          include: {
            exercises: true,
          },
          orderBy: {
            dayNumber: 'asc',
          },
        },
      },
    });
  }

  async createWorkoutPlan(createDto: CreateWorkoutPlanDto): Promise<WorkoutPlanDto> {
    return await this.prisma.workoutPlan.create({
      data: {
        name: createDto.name,
        advice: createDto.advice,
        days: {
          create: createDto.days.map((day) => ({
            dayNumber: day.dayNumber,
            muscleGroup: day.muscleGroup,
            exercises: {
              create: day.exercises.map((exercise) => ({
                name: exercise.name,
                sets: exercise.sets,
                reps: exercise.reps,
              })),
            },
          })),
        },
      },
      include: {
        days: {
          include: {
            exercises: true,
          },
          orderBy: {
            dayNumber: 'asc',
          },
        },
      },
    });
  }

  async updateWorkoutPlan(id: number, updateDto: CreateWorkoutPlanDto): Promise<WorkoutPlanDto> {
    return await this.prisma.$transaction(async (tx) => {
      const existing = await tx.workoutPlan.findUnique({
        where: { id },
      });

      if (!existing) {
        throw new NotFoundException(`Workout plan with ID ${id} not found`);
      }

      await tx.workoutDay.deleteMany({
        where: { workoutPlanId: id },
      });

      return await tx.workoutPlan.update({
        where: { id },
        data: {
          name: updateDto.name,
          advice: updateDto.advice,
          days: {
            create: updateDto.days.map((day) => ({
              dayNumber: day.dayNumber,
              muscleGroup: day.muscleGroup,
              exercises: {
                create: day.exercises.map((exercise) => ({
                  name: exercise.name,
                  sets: exercise.sets,
                  reps: exercise.reps,
                })),
              },
            })),
          },
        },
        include: {
          days: {
            include: {
              exercises: true,
            },
            orderBy: {
              dayNumber: 'asc',
            },
          },
        },
      });
    });
  }

  async deleteWorkoutPlan(id: number): Promise<void> {
    const existing = await this.prisma.workoutPlan.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException(`Workout plan with ID ${id} not found`);
    }

    await this.prisma.workoutPlan.delete({
      where: { id },
    });
  }
}

