import { Injectable, NotFoundException } from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { calculateFine } from './fine-calculator';

const LOAN_DAYS = 14;
const FINE_PER_DAY = 1;

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, bookIds: number[]) {
    const uniqueIds = [...new Set(bookIds)];

    const books = await this.prisma.book.findMany({
      where: { id: { in: uniqueIds } },
    });
    if (books.length !== uniqueIds.length) {
      throw new NotFoundException('One or more books were not found');
    }

    return this.prisma.$transaction(
      uniqueIds.map((bookId) =>
        this.prisma.borrowRequest.create({ data: { userId, bookId } }),
      ),
    );
  }

  findAll(status?: BorrowStatus) {
    return this.prisma.borrowRequest.findMany({
      where: status ? { status } : undefined,
      include: {
        user: { select: { id: true, name: true, email: true } },
        book: { select: { id: true, title: true, author: true } },
      },
      orderBy: { requestedAt: 'desc' },
    });
  }

  findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      include: { book: { select: { id: true, title: true, author: true } } },
      orderBy: { requestedAt: 'desc' },
    });
  }

  async updateStatus(id: number, status: BorrowStatus, dueDate?: string) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });
    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    const data: {
      status: BorrowStatus;
      dueDate?: Date;
      returnedAt?: Date;
      fineAmount?: number;
    } = { status };

    if (status === BorrowStatus.APPROVED) {
      data.dueDate = dueDate
        ? new Date(dueDate)
        : new Date(Date.now() + LOAN_DAYS * 24 * 60 * 60 * 1000);
    }

    if (status === BorrowStatus.RETURNED) {
      const returnedAt = new Date();
      data.returnedAt = returnedAt;
      if (request.dueDate) {
        data.fineAmount = calculateFine(
          request.dueDate,
          returnedAt,
          FINE_PER_DAY,
        );
      }
    }

    return this.prisma.borrowRequest.update({ where: { id }, data });
  }
}