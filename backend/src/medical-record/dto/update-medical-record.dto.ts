import { IsString, IsOptional, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateMedicalRecordDto {
  @ApiProperty({ example: 'Pusing setelah 30 menit minum obat', required: false })
  @IsOptional()
  @IsString()
  symptoms?: string;

  @ApiProperty({ example: 'sedang', enum: ['ringan', 'sedang', 'berat'], required: false })
  @IsOptional()
  @IsString()
  @IsIn(['ringan', 'sedang', 'berat'])
  severity?: string;

  @ApiProperty({ example: 'Gejala hilang setelah 1 jam', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
