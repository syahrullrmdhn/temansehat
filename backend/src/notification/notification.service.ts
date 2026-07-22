import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationService {
  constructor(private prisma: PrismaService) {}

  async subscribe(userId: string, endpoint: string, keys: { p256dh: string; auth: string }) {
    const existing = await this.prisma.pushSubscription.findFirst({
      where: { userId, endpoint },
    });

    if (existing) {
      return this.prisma.pushSubscription.update({
        where: { id: existing.id },
        data: { keys: JSON.stringify(keys) },
      });
    }

    return this.prisma.pushSubscription.create({
      data: {
        userId,
        endpoint,
        keys: JSON.stringify(keys),
      },
    });
  }

  async getMissedMedications(elderlyProfileId: string) {
    const now = new Date();

    const medications = await this.prisma.medication.findMany({
      where: { elderlyProfileId },
      include: { scheduleTimes: true },
    });

    const missed: Array<{
      medicationId: string;
      medicationName: string;
      dosage: string;
      timeOfDay: string;
      scheduledAt: string;
    }> = [];

    for (const med of medications) {
      for (const st of med.scheduleTimes) {
        const [hours, minutes] = st.timeOfDay.split(':').map(Number);
        const scheduledAt = new Date(now);
        scheduledAt.setHours(hours, minutes, 0, 0);

        const diffMinutes = (now.getTime() - scheduledAt.getTime()) / (1000 * 60);

        if (diffMinutes > 30) {
          const record = await this.prisma.adherenceRecord.findFirst({
            where: {
              medicationId: med.id,
              scheduledAt,
            },
          });

          if (!record) {
            missed.push({
              medicationId: med.id,
              medicationName: med.name,
              dosage: med.dosage,
              timeOfDay: st.timeOfDay,
              scheduledAt: scheduledAt.toISOString(),
            });
          }
        }
      }
    }

    return missed;
  }
}
