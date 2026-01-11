import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AvailabilityDto } from './dto/availability.dto';
import { CreateAvailabilityDto } from './dto/create-availability.dto';

@Injectable()
export class AvailabilityService {
  constructor(private prisma: PrismaService) {}

  async createAvailability(createDto: CreateAvailabilityDto): Promise<AvailabilityDto> {
    return await this.prisma.availability.create({
      data: {
        sessionName: createDto.sessionName,
        startTime: createDto.startTime,
        endTime: createDto.endTime,
        dates: createDto.dates,
      },
    });
  }

  async findAllAvailabilities(): Promise<AvailabilityDto[]> {
    return await this.prisma.availability.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findAvailabilityById(id: number): Promise<AvailabilityDto | null> {
    return await this.prisma.availability.findUnique({
      where: { id },
    });
  }

  async deleteAvailabilitySlot(id: number, date: string): Promise<void> {
    const availability = await this.prisma.availability.findUnique({
      where: { id },
    });

    if (!availability) {
      throw new NotFoundException(`Availability with ID ${id} not found`);
    }

    const normalizedRequestDate = date.trim();
    const dateIndex = availability.dates.findIndex(
      (d) => d.trim() === normalizedRequestDate
    );

    if (dateIndex === -1) {
      throw new NotFoundException(
        `Date ${date} not found in availability record. Available dates: ${availability.dates.join(', ')}`
      );
    }

    const dateToRemove = availability.dates[dateIndex];
    const updatedDates = availability.dates.filter((d) => d !== dateToRemove);

    if (updatedDates.length === 0) {
      await this.prisma.availability.delete({
        where: { id },
      });
    } else {
      await this.prisma.availability.update({
        where: { id },
        data: {
          dates: updatedDates,
        },
      });
    }
  }
}

