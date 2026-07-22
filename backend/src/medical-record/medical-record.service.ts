import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMedicalRecordDto } from './dto/create-medical-record.dto';
import { UpdateMedicalRecordDto } from './dto/update-medical-record.dto';

@Injectable()
export class MedicalRecordService {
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
      if (!link) throw new ForbiddenException('Not linked to this elderly profile');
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

    return this.prisma.medicalRecord.findMany({
      where: { elderlyProfileId },
      include: {
        medication: {
          select: { id: true, name: true, dosage: true, frequency: true, startDate: true, endDate: true },
        },
      },
      orderBy: { recordedAt: 'desc' },
    });
  }

  async create(userId: string, role: string, dto: CreateMedicalRecordDto) {
    await this.checkAccess(dto.elderlyProfileId, userId, role);

    return this.prisma.medicalRecord.create({
      data: {
        medicationId: dto.medicationId,
        elderlyProfileId: dto.elderlyProfileId,
        symptoms: dto.symptoms,
        severity: dto.severity,
        notes: dto.notes,
      },
      include: {
        medication: {
          select: { id: true, name: true, dosage: true, frequency: true, startDate: true, endDate: true },
        },
      },
    });
  }

  async update(id: string, userId: string, role: string, dto: UpdateMedicalRecordDto) {
    const record = await this.prisma.medicalRecord.findUnique({
      where: { id },
    });
    if (!record) throw new NotFoundException('Medical record not found');

    await this.checkAccess(record.elderlyProfileId, userId, role);

    return this.prisma.medicalRecord.update({
      where: { id },
      data: {
        ...(dto.symptoms !== undefined && { symptoms: dto.symptoms }),
        ...(dto.severity !== undefined && { severity: dto.severity }),
        ...(dto.notes !== undefined && { notes: dto.notes }),
      },
      include: {
        medication: {
          select: { id: true, name: true, dosage: true, frequency: true, startDate: true, endDate: true },
        },
      },
    });
  }

  async remove(id: string, userId: string, role: string) {
    const record = await this.prisma.medicalRecord.findUnique({
      where: { id },
    });
    if (!record) throw new NotFoundException('Medical record not found');

    await this.checkAccess(record.elderlyProfileId, userId, role);

    return this.prisma.medicalRecord.delete({ where: { id } });
  }
}
