import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  await prisma.adherenceRecord.deleteMany();
  await prisma.scheduleTime.deleteMany();
  await prisma.medication.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.caregiverElderly.deleteMany();
  await prisma.elderlyProfile.deleteMany();
  await prisma.pushSubscription.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 10);

  const caregiver = await prisma.user.create({
    data: {
      name: 'Pak Budi',
      email: 'caregiver@temansehat.com',
      passwordHash,
      role: 'caregiver',
    },
  });

  const elderlyUser = await prisma.user.create({
    data: {
      name: 'Bu Siti',
      email: 'lansia@temansehat.com',
      passwordHash,
      role: 'elderly',
    },
  });

  const elderlyProfile = await prisma.elderlyProfile.create({
    data: {
      userId: elderlyUser.id,
      displayName: 'Bu Siti',
      birthDate: '1950-05-15',
      notes: 'Pensiunan guru, tinggal sendiri',
    },
  });

  await prisma.caregiverElderly.create({
    data: {
      caregiverUserId: caregiver.id,
      elderlyProfileId: elderlyProfile.id,
    },
  });

  const med1 = await prisma.medication.create({
    data: {
      elderlyProfileId: elderlyProfile.id,
      name: 'Amlodipine',
      dosage: '5mg',
      frequency: 'Sekali sehari',
      startDate: '2026-01-01',
      notes: 'Untuk tekanan darah tinggi',
      scheduleTimes: {
        create: [{ timeOfDay: '08:00' }],
      },
    },
    include: { scheduleTimes: true },
  });

  const med2 = await prisma.medication.create({
    data: {
      elderlyProfileId: elderlyProfile.id,
      name: 'Metformin',
      dosage: '500mg',
      frequency: 'Dua kali sehari',
      startDate: '2026-01-01',
      notes: 'Untuk diabetes tipe 2',
      scheduleTimes: {
        create: [{ timeOfDay: '08:00' }, { timeOfDay: '20:00' }],
      },
    },
    include: { scheduleTimes: true },
  });

  const now = new Date();
  const adherenceRecords: Array<{
    medicationId: string;
    scheduledAt: Date;
    takenAt: Date;
    status: string;
  }> = [];

  for (let i = 6; i >= 0; i--) {
    const day = new Date(now);
    day.setDate(day.getDate() - i);
    day.setHours(0, 0, 0, 0);

    const morningScheduled = new Date(day);
    morningScheduled.setHours(8, 0, 0, 0);
    const morningTaken = new Date(day);
    morningTaken.setHours(8, 5 + Math.floor(Math.random() * 25), 0, 0);

    if (i > 0) {
      adherenceRecords.push({
        medicationId: med1.id,
        scheduledAt: morningScheduled,
        takenAt: morningTaken,
        status: 'taken',
      });

      adherenceRecords.push({
        medicationId: med2.id,
        scheduledAt: morningScheduled,
        takenAt: morningTaken,
        status: 'taken',
      });
    }

    if (i > 1) {
      const eveningScheduled = new Date(day);
      eveningScheduled.setHours(20, 0, 0, 0);
      const eveningTaken = new Date(day);
      eveningTaken.setHours(20, 3 + Math.floor(Math.random() * 20), 0, 0);

      adherenceRecords.push({
        medicationId: med2.id,
        scheduledAt: eveningScheduled,
        takenAt: eveningTaken,
        status: 'taken',
      });
    }

    if (i === 3) {
      adherenceRecords.push({
        medicationId: med2.id,
        scheduledAt: new Date(day.setHours(20, 0, 0, 0)),
        takenAt: null as any,
        status: 'skipped',
      });
    }
  }

  await prisma.adherenceRecord.createMany({ data: adherenceRecords });

  const appointmentDate = new Date(now);
  appointmentDate.setDate(appointmentDate.getDate() + 3);
  appointmentDate.setHours(10, 0, 0, 0);

  await prisma.appointment.create({
    data: {
      elderlyProfileId: elderlyProfile.id,
      doctorName: 'Dr. Andi Sp.PD',
      location: 'RS Harapan Bunda, Ruang 204',
      scheduledAt: appointmentDate,
      notes: 'Kontrol rutin diabetes dan tekanan darah',
    },
  });

  console.log('Seed data created successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
