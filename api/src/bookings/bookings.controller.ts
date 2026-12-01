import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import type { AuthRequest } from '../auth/auth-request';

@Controller('bookings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BookingsController {
  constructor(private readonly service: BookingsService) {}

  @Get('spaces')
  findSpaces() {
    return this.service.findSpaces();
  }

  @Post()
  create(@Request() req: AuthRequest, @Body() dto: CreateBookingDto) {
    return this.service.create(
      req.user.userId,
      dto.spaceId,
      dto.startTime,
      dto.endTime,
    );
  }

  @Get('mine')
  findMine(@Request() req: AuthRequest) {
    return this.service.findMine(req.user.userId);
  }

  @Get()
  @Roles('LIBRARIAN')
  findAll() {
    return this.service.findAll();
  }
}