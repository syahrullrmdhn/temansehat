import { IsString, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class ScheduleTimeDto {
  @ApiProperty({ example: '08:00' })
  @IsString()
  timeOfDay: string;
}

export class UpdateMedicationDto {
  @ApiProperty({ example: 'Amlodipine', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ example: '10mg', required: false })
  @IsOptional()
  @IsString()
  dosage?: string;

  @ApiProperty({ example: 'Dua kali sehari', required: false })
  @IsOptional()
  @IsString()
  frequency?: string;

  @ApiProperty({ example: '2026-01-01', required: false })
  @IsOptional()
  @IsString()
  startDate?: string;

  @ApiProperty({ example: '2026-12-31', required: false })
  @IsOptional()
  @IsString()
  endDate?: string;

  @ApiProperty({ example: 'Updated notes', required: false })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty({ example: 'https://example.com/pill.jpg', required: false })
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiProperty({ type: [ScheduleTimeDto], required: false })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ScheduleTimeDto)
  scheduleTimes?: ScheduleTimeDto[];
}
