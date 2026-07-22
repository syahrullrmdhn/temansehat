import { IsString, IsNotEmpty, IsOptional, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAdherenceDto {
  @ApiProperty({ example: 'uuid-of-medication' })
  @IsString()
  @IsNotEmpty()
  medicationId: string;

  @ApiProperty({ example: '2026-07-22T08:00:00.000Z' })
  @IsString()
  @IsNotEmpty()
  scheduledAt: string;

  @ApiProperty({ example: 'taken', enum: ['taken', 'skipped', 'missed'] })
  @IsString()
  @IsNotEmpty()
  @IsIn(['taken', 'skipped', 'missed'])
  status: string;

  @ApiProperty({ example: 'Sedang tidak enak badan', required: false })
  @IsOptional()
  @IsString()
  reason?: string;
}
