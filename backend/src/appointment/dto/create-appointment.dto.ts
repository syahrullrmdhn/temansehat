import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAppointmentDto {
  @ApiProperty({ example: 'uuid-of-elderly-profile' })
  @IsString()
  @IsNotEmpty()
  elderlyProfileId: string;

  @ApiProperty({ example: 'Dr. Andi Sp.PD' })
  @IsString()
  @IsNotEmpty()
  doctorName: string;

  @ApiProperty({ example: 'RS Harapan Bunda, Ruang 204' })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiProperty({ example: '2026-07-25T10:00:00.000Z' })
  @IsString()
  @IsNotEmpty()
  scheduledAt: string;

  @ApiProperty({ example: 'Kontrol rutin', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
