import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMedicationDto } from './dto/create-medication.dto';
import { UpdateMedicationDto } from './dto/update-medication.dto';

@Injectable()
export class MedicationService {
  constructor(private prisma: PrismaService) {}

  private async checkAccess(elderlyProfileId: string, userId: string, role: string) {
    if (role === 'caregiver') {
      const link = await this.prisma.caregiverElderly.findUnique({
        where: {
          caregiverUserId_elderlyProfileId: {
            caregiverUserId: userId,
            elderlyProfileId,
          },
        },
      });
      if (!link) {
        throw new ForbiddenException('Not linked to this elderly profile');
      }
    } else {
      const profile = await this.prisma.elderlyProfile.findUnique({
        where: { id: elderlyProfileId },
      });
      if (!profile || profile.userId !== userId) {
        throw new ForbiddenException('Not your profile');
      }
    }
  }

  async findAll(elderlyProfileId: string, userId: string, role: string) {
    await this.checkAccess(elderlyProfileId, userId, role);

    return this.prisma.medication.findMany({
      where: { elderlyProfileId },
      include: { scheduleTimes: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(userId: string, role: string, dto: CreateMedicationDto) {
    await this.checkAccess(dto.elderlyProfileId, userId, role);

    return this.prisma.medication.create({
      data: {
        elderlyProfileId: dto.elderlyProfileId,
        name: dto.name,
        dosage: dto.dosage,
        frequency: dto.frequency,
        startDate: dto.startDate,
        endDate: dto.endDate,
        notes: dto.notes,
        imageUrl: dto.imageUrl,
        scheduleTimes: {
          create: dto.scheduleTimes.map((st) => ({
            timeOfDay: st.timeOfDay,
          })),
        },
      },
      include: { scheduleTimes: true },
    });
  }

  async findOne(id: string, userId: string, role: string) {
    const medication = await this.prisma.medication.findUnique({
      where: { id },
      include: {
        scheduleTimes: true,
        adherenceRecords: {
          orderBy: { scheduledAt: 'desc' },
          take: 30,
        },
      },
    });

    if (!medication) {
      throw new NotFoundException('Medication not found');
    }

    await this.checkAccess(medication.elderlyProfileId, userId, role);

    return medication;
  }

  async update(id: string, userId: string, role: string, dto: UpdateMedicationDto) {
    const medication = await this.prisma.medication.findUnique({
      where: { id },
      include: { scheduleTimes: true },
    });

    if (!medication) {
      throw new NotFoundException('Medication not found');
    }

    await this.checkAccess(medication.elderlyProfileId, userId, role);

    if (dto.scheduleTimes) {
      await this.prisma.scheduleTime.deleteMany({
        where: { medicationId: id },
      });
    }

    return this.prisma.medication.update({
      where: { id },
      data: {
        ...(dto.name !== undefined && { name: dto.name }),
        ...(dto.dosage !== undefined && { dosage: dto.dosage }),
        ...(dto.frequency !== undefined && { frequency: dto.frequency }),
        ...(dto.startDate !== undefined && { startDate: dto.startDate }),
        ...(dto.endDate !== undefined && { endDate: dto.endDate }),
        ...(dto.notes !== undefined && { notes: dto.notes }),
        ...(dto.imageUrl !== undefined && { imageUrl: dto.imageUrl }),
        ...(dto.scheduleTimes && {
          scheduleTimes: {
            create: dto.scheduleTimes.map((st) => ({
              timeOfDay: st.timeOfDay,
            })),
          },
        }),
      },
      include: { scheduleTimes: true },
    });
  }

  async remove(id: string, userId: string, role: string) {
    const medication = await this.prisma.medication.findUnique({
      where: { id },
    });

    if (!medication) {
      throw new NotFoundException('Medication not found');
    }

    await this.checkAccess(medication.elderlyProfileId, userId, role);

    await this.prisma.adherenceRecord.deleteMany({
      where: { medicationId: id },
    });
    await this.prisma.scheduleTime.deleteMany({
      where: { medicationId: id },
    });

    return this.prisma.medication.delete({ where: { id } });
  }
}
