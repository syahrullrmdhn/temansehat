import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ElderlyModule } from './elderly/elderly.module';
import { MedicationModule } from './medication/medication.module';
import { AdherenceModule } from './adherence/adherence.module';
import { AppointmentModule } from './appointment/appointment.module';
import { NotificationModule } from './notification/notification.module';
import { ScheduleModule } from './schedule/schedule.module';
import { MedicalRecordModule } from './medical-record/medical-record.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    ElderlyModule,
    MedicationModule,
    AdherenceModule,
    AppointmentModule,
    NotificationModule,
    ScheduleModule,
    MedicalRecordModule,
  ],
})
export class AppModule {}
