import { IsString, IsNotEmpty, IsOptional, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMedicalRecordDto {
  @ApiProperty({ example: 'medication-uuid' })
  @IsString()
  @IsNotEmpty()
  medicationId: string;

  @ApiProperty({ example: 'profile-uuid' })
  @IsString()
  @IsNotEmpty()
  elderlyProfileId: string;

  @ApiProperty({ example: 'Pusing setelah 30 menit minum obat, mual ringan' })
  @IsString()
  @IsNotEmpty()
  symptoms: string;

  @ApiProperty({ example: 'ringan', enum: ['ringan', 'sedang', 'berat'] })
  @IsString()
  @IsNotEmpty()
  @IsIn(['ringan', 'sedang', 'berat'])
  severity: string;

  @ApiProperty({ example: 'Gejala hilang setelah 1 jam', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
