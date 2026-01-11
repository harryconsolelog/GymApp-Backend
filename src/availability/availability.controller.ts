import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  Logger,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import { AvailabilityDto } from './dto/availability.dto';
import { CreateAvailabilityDto } from './dto/create-availability.dto';

@Controller('availability')
export class AvailabilityController {
  private readonly logger = new Logger(AvailabilityController.name);

  constructor(private readonly availabilityService: AvailabilityService) {}

  @Get()
  async getAvailabilities(): Promise<AvailabilityDto[]> {
    this.logger.log('GET /api/availability');
    return await this.availabilityService.findAllAvailabilities();
  }

  @Get(':id')
  async getAvailabilityById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<AvailabilityDto | null> {
    this.logger.log(`GET /api/availability/${id}`);
    return await this.availabilityService.findAvailabilityById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createAvailability(
    @Body() createDto: CreateAvailabilityDto,
  ): Promise<AvailabilityDto> {
    this.logger.log('POST /api/availability');
    return await this.availabilityService.createAvailability(createDto);
  }

  @Delete(':id/slot')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteAvailabilitySlot(
    @Param('id', ParseIntPipe) id: number,
    @Query('date') date: string,
  ): Promise<void> {
    this.logger.log(`DELETE /api/availability/${id}/slot`);
    if (!date) {
      throw new BadRequestException('Date query parameter is required');
    }
    await this.availabilityService.deleteAvailabilitySlot(id, date);
  }
}

