import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import type { AuthRequest } from '../auth/auth-request';
import { BorrowStatus } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';


@Controller('borrow-requests')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BorrowRequestsController {
  constructor(private readonly service: BorrowRequestsService) {}

  @Post()
  create(@Request() req: AuthRequest, @Body() dto: CreateBorrowRequestDto) {
    return this.service.create(req.user.userId, dto.bookIds);
  }

  @Get('mine')
  findMine(@Request() req: AuthRequest) {
    return this.service.findMine(req.user.userId);
  }

  @Get()
  @Roles('LIBRARIAN')
  findAll(@Query('status') status?: BorrowStatus) {
    return this.service.findAll(status);
  }

  @Patch(':id')
  @Roles('LIBRARIAN')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBorrowRequestDto,
  ) {
    return this.service.updateStatus(id, dto.status, dto.dueDate);
  }
}