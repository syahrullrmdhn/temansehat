import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { CreateElderlyDto } from './dto/create-elderly.dto';
import { UpdateElderlyDto } from './dto/update-elderly.dto';
import { CreateElderlyAccountDto } from './dto/create-elderly-account.dto';

@Injectable()
export class ElderlyService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId: string, role: string) {
    if (role === 'caregiver') {
      const links = await this.prisma.caregiverElderly.findMany({
        where: { caregiverUserId: userId },
        include: {
          elderly: {
            include: {
              user: { select: { id: true, name: true, email: true } },
            },
          },
        },
      });
      return links.map((l) => l.elderly);
    }

    const profile = await this.prisma.elderlyProfile.findFirst({
      where: { userId },
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
    });
    return profile ? [profile] : [];
  }

  async create(userId: string, dto: CreateElderlyDto) {
    const profile = await this.prisma.elderlyProfile.create({
      data: {
        displayName: dto.displayName,
        birthDate: dto.birthDate,
        notes: dto.notes,
      },
    });

    await this.prisma.caregiverElderly.create({
      data: {
        caregiverUserId: userId,
        elderlyProfileId: profile.id,
      },
    });

    return profile;
  }

  async createAccount(caregiverUserId: string, dto: CreateElderlyAccountDto) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException('Email sudah terdaftar');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        passwordHash,
        role: 'elderly',
      },
    });

    const profile = await this.prisma.elderlyProfile.create({
      data: {
        userId: user.id,
        displayName: dto.name,
        birthDate: dto.birthDate,
        notes: dto.notes,
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
    });

    await this.prisma.caregiverElderly.create({
      data: {
        caregiverUserId,
        elderlyProfileId: profile.id,
      },
    });

    return profile;
  }

  async findOne(id: string, userId: string, role: string) {
    const profile = await this.prisma.elderlyProfile.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true } },
        medications: {
          include: { scheduleTimes: true },
        },
        appointments: {
          orderBy: { scheduledAt: 'asc' },
        },
      },
    });

    if (!profile) {
      throw new NotFoundException('Elderly profile not found');
    }

    if (role === 'caregiver') {
      const link = await this.prisma.caregiverElderly.findUnique({
        where: {
          caregiverUserId_elderlyProfileId: {
            caregiverUserId: userId,
            elderlyProfileId: id,
          },
        },
      });
      if (!link) {
        throw new ForbiddenException('Not linked to this elderly profile');
      }
    } else if (profile.userId !== userId) {
      throw new ForbiddenException('Not your profile');
    }

    return profile;
  }

  async update(id: string, userId: string, role: string, dto: UpdateElderlyDto) {
    await this.findOne(id, userId, role);

    return this.prisma.elderlyProfile.update({
      where: { id },
      data: {
        ...(dto.displayName !== undefined && { displayName: dto.displayName }),
        ...(dto.birthDate !== undefined && { birthDate: dto.birthDate }),
        ...(dto.notes !== undefined && { notes: dto.notes }),
      },
    });
  }

  async remove(id: string, userId: string, role: string) {
    await this.findOne(id, userId, role);

    await this.prisma.caregiverElderly.deleteMany({
      where: { elderlyProfileId: id },
    });

    await this.prisma.adherenceRecord.deleteMany({
      where: { medication: { elderlyProfileId: id } },
    });
    await this.prisma.scheduleTime.deleteMany({
      where: { medication: { elderlyProfileId: id } },
    });
    await this.prisma.medication.deleteMany({
      where: { elderlyProfileId: id },
    });
    await this.prisma.appointment.deleteMany({
      where: { elderlyProfileId: id },
    });

    return this.prisma.elderlyProfile.delete({ where: { id } });
  }
}
