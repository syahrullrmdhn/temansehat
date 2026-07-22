import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAdherenceDto } from './dto/create-adherence.dto';

@Injectable()
export class AdherenceService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateAdherenceDto) {
    const medication = await this.prisma.medication.findUnique({
      where: { id: dto.medicationId },
    });
    if (!medication) {
      throw new NotFoundException('Medication not found');
    }

    const existing = await this.prisma.adherenceRecord.findFirst({
      where: {
        medicationId: dto.medicationId,
        scheduledAt: new Date(dto.scheduledAt),
      },
    });
    if (existing) {
      return this.prisma.adherenceRecord.update({
        where: { id: existing.id },
        data: {
          status: dto.status,
          takenAt: dto.status === 'taken' ? new Date() : null,
          reason: dto.reason,
        },
      });
    }

    return this.prisma.adherenceRecord.create({
      data: {
        medicationId: dto.medicationId,
        scheduledAt: new Date(dto.scheduledAt),
        takenAt: dto.status === 'taken' ? new Date() : null,
        status: dto.status,
        reason: dto.reason,
      },
    });
  }

  async findAll(
    elderlyProfileId: string,
    from?: string,
    to?: string,
  ) {
    const medicationIds = (
      await this.prisma.medication.findMany({
        where: { elderlyProfileId },
        select: { id: true },
      })
    ).map((m) => m.id);

    const where: any = {
      medicationId: { in: medicationIds },
    };

    if (from || to) {
      where.scheduledAt = {};
      if (from) {
        where.scheduledAt.gte = new Date(from);
      }
      if (to) {
        where.scheduledAt.lte = new Date(to);
      }
    }

    return this.prisma.adherenceRecord.findMany({
      where,
      include: {
        medication: {
          select: { id: true, name: true, dosage: true },
        },
      },
      orderBy: { scheduledAt: 'desc' },
    });
  }

  async getStats(elderlyProfileId: string, period: 'weekly' | 'monthly') {
    const medicationIds = (
      await this.prisma.medication.findMany({
        where: { elderlyProfileId },
        select: { id: true },
      })
    ).map((m) => m.id);

    const now = new Date();
    const startDate = new Date();
    if (period === 'weekly') {
      startDate.setDate(now.getDate() - 7);
    } else {
      startDate.setMonth(now.getMonth() - 1);
    }

    const records = await this.prisma.adherenceRecord.findMany({
      where: {
        medicationId: { in: medicationIds },
        scheduledAt: {
          gte: startDate,
          lte: now,
        },
      },
    });

    const total = records.length;
    const taken = records.filter((r) => r.status === 'taken').length;
    const skipped = records.filter((r) => r.status === 'skipped').length;
    const missed = records.filter((r) => r.status === 'missed').length;
    const rate = total > 0 ? Math.round((taken / total) * 100) : 0;

    return {
      period,
      total,
      taken,
      skipped,
      missed,
      adherenceRate: rate,
    };
  }
}
