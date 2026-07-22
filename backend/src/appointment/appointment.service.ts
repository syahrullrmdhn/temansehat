import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@Injectable()
export class AppointmentService {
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

    return this.prisma.appointment.findMany({
      where: { elderlyProfileId },
      orderBy: { scheduledAt: 'asc' },
    });
  }

  async create(userId: string, role: string, dto: CreateAppointmentDto) {
    await this.checkAccess(dto.elderlyProfileId, userId, role);

    return this.prisma.appointment.create({
      data: {
        elderlyProfileId: dto.elderlyProfileId,
        doctorName: dto.doctorName,
        location: dto.location,
        scheduledAt: new Date(dto.scheduledAt),
        notes: dto.notes,
      },
    });
  }

  async findOne(id: string, userId: string, role: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    await this.checkAccess(appointment.elderlyProfileId, userId, role);

    return appointment;
  }

  async update(id: string, userId: string, role: string, dto: UpdateAppointmentDto) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    await this.checkAccess(appointment.elderlyProfileId, userId, role);

    return this.prisma.appointment.update({
      where: { id },
      data: {
        ...(dto.doctorName !== undefined && { doctorName: dto.doctorName }),
        ...(dto.location !== undefined && { location: dto.location }),
        ...(dto.scheduledAt !== undefined && { scheduledAt: new Date(dto.scheduledAt) }),
        ...(dto.notes !== undefined && { notes: dto.notes }),
      },
    });
  }

  async remove(id: string, userId: string, role: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    await this.checkAccess(appointment.elderlyProfileId, userId, role);

    return this.prisma.appointment.delete({ where: { id } });
  }
}
