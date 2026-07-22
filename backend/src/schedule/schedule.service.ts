import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ScheduleService {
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

  async getTodaySchedule(elderlyProfileId: string, userId: string, role: string) {
    await this.checkAccess(elderlyProfileId, userId, role);

    const medications = await this.prisma.medication.findMany({
      where: { elderlyProfileId },
      include: {
        scheduleTimes: true,
      },
    });

    const now = new Date();
    const todayStart = new Date(now);
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date(now);
    todayEnd.setHours(23, 59, 59, 999);

    const medicationIds = medications.map((m) => m.id);

    const adherenceRecords = await this.prisma.adherenceRecord.findMany({
      where: {
        medicationId: { in: medicationIds },
        scheduledAt: {
          gte: todayStart,
          lte: todayEnd,
        },
      },
    });

    const schedule: Array<{
      medicationId: string;
      medicationName: string;
      dosage: string;
      scheduleTimeId: string;
      timeOfDay: string;
      scheduledAt: string;
      status: string;
      adherenceRecord: any;
    }> = [];

    for (const med of medications) {
      for (const st of med.scheduleTimes) {
        const [hours, minutes] = st.timeOfDay.split(':').map(Number);
        const scheduledAt = new Date(now);
        scheduledAt.setHours(hours, minutes, 0, 0);

        const record = adherenceRecords.find(
          (r) =>
            r.medicationId === med.id &&
            r.scheduledAt.getHours() === hours &&
            r.scheduledAt.getMinutes() === minutes,
        );

        let status: string;
        if (record) {
          status = record.status;
        } else if (scheduledAt < now && this.getMinutesDiff(scheduledAt, now) > 30) {
          status = 'missed';
        } else if (scheduledAt <= now && this.getMinutesDiff(scheduledAt, now) <= 30) {
          status = 'due';
        } else {
          status = 'upcoming';
        }

        schedule.push({
          medicationId: med.id,
          medicationName: med.name,
          dosage: med.dosage,
          scheduleTimeId: st.id,
          timeOfDay: st.timeOfDay,
          scheduledAt: scheduledAt.toISOString(),
          status,
          adherenceRecord: record || null,
        });
      }
    }

    schedule.sort(
      (a, b) =>
        new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime(),
    );

    return schedule;
  }

  async getNowSchedule(elderlyProfileId: string, userId: string, role: string) {
    const fullSchedule = await this.getTodaySchedule(
      elderlyProfileId,
      userId,
      role,
    );

    const now = new Date();
    return fullSchedule.filter((item) => {
      const scheduled = new Date(item.scheduledAt);
      const diffMinutes = Math.abs(
        (now.getTime() - scheduled.getTime()) / (1000 * 60),
      );
      return diffMinutes <= 30;
    });
  }

  private getMinutesDiff(a: Date, b: Date): number {
    return Math.abs((b.getTime() - a.getTime()) / (1000 * 60));
  }
}
