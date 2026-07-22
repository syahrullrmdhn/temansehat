import { IsString, IsNotEmpty, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class ScheduleTimeDto {
  @ApiProperty({ example: '08:00' })
  @IsString()
  @IsNotEmpty()
  timeOfDay: string;
}

export class CreateMedicationDto {
  @ApiProperty({ example: 'uuid-of-elderly-profile' })
  @IsString()
  @IsNotEmpty()
  elderlyProfileId: string;

  @ApiProperty({ example: 'Amlodipine' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '5mg' })
  @IsString()
  @IsNotEmpty()
  dosage: string;

  @ApiProperty({ example: 'Sekali sehari' })
  @IsString()
  @IsNotEmpty()
  frequency: string;

  @ApiProperty({ example: '2026-01-01', required: false })
  @IsOptional()
  @IsString()
  startDate?: string;

  @ApiProperty({ example: '2026-12-31', required: false })
  @IsOptional()
  @IsString()
  endDate?: string;

  @ApiProperty({ example: 'Untuk tekanan darah tinggi', required: false })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty({ example: 'https://example.com/pill.jpg', required: false })
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiProperty({ type: [ScheduleTimeDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ScheduleTimeDto)
  scheduleTimes: ScheduleTimeDto[];
}
