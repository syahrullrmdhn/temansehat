import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateAppointmentDto {
  @ApiProperty({ example: 'Dr. Andi Sp.PD', required: false })
  @IsOptional()
  @IsString()
  doctorName?: string;

  @ApiProperty({ example: 'RS Harapan Bunda, Ruang 301', required: false })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiProperty({ example: '2026-07-25T10:00:00.000Z', required: false })
  @IsOptional()
  @IsString()
  scheduledAt?: string;

  @ApiProperty({ example: 'Updated notes', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
