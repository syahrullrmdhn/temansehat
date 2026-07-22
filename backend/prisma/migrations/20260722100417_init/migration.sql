-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "ElderlyProfile" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT,
    "display_name" TEXT NOT NULL,
    "birth_date" TEXT,
    "notes" TEXT,
    CONSTRAINT "ElderlyProfile_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "CaregiverElderly" (
    "caregiver_user_id" TEXT NOT NULL,
    "elderly_profile_id" TEXT NOT NULL,

    PRIMARY KEY ("caregiver_user_id", "elderly_profile_id"),
    CONSTRAINT "CaregiverElderly_caregiver_user_id_fkey" FOREIGN KEY ("caregiver_user_id") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "CaregiverElderly_elderly_profile_id_fkey" FOREIGN KEY ("elderly_profile_id") REFERENCES "ElderlyProfile" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Medication" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "elderly_profile_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "dosage" TEXT NOT NULL,
    "frequency" TEXT NOT NULL,
    "start_date" TEXT,
    "end_date" TEXT,
    "notes" TEXT,
    "image_url" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Medication_elderly_profile_id_fkey" FOREIGN KEY ("elderly_profile_id") REFERENCES "ElderlyProfile" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ScheduleTime" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "medication_id" TEXT NOT NULL,
    "time_of_day" TEXT NOT NULL,
    CONSTRAINT "ScheduleTime_medication_id_fkey" FOREIGN KEY ("medication_id") REFERENCES "Medication" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AdherenceRecord" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "medication_id" TEXT NOT NULL,
    "scheduled_at" DATETIME NOT NULL,
    "taken_at" DATETIME,
    "status" TEXT NOT NULL,
    "reason" TEXT,
    CONSTRAINT "AdherenceRecord_medication_id_fkey" FOREIGN KEY ("medication_id") REFERENCES "Medication" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Appointment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "elderly_profile_id" TEXT NOT NULL,
    "doctor_name" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "scheduled_at" DATETIME NOT NULL,
    "notes" TEXT,
    "reminder_sent" BOOLEAN NOT NULL DEFAULT false,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Appointment_elderly_profile_id_fkey" FOREIGN KEY ("elderly_profile_id") REFERENCES "ElderlyProfile" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "PushSubscription" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT NOT NULL,
    "endpoint" TEXT NOT NULL,
    "keys" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "PushSubscription_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "ElderlyProfile_user_id_key" ON "ElderlyProfile"("user_id");
