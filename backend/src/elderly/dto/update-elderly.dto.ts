import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateElderlyDto {
  @ApiProperty({ example: 'Bu Siti Aminah', required: false })
  @IsOptional()
  @IsString()
  displayName?: string;

  @ApiProperty({ example: '1950-05-15', required: false })
  @IsOptional()
  @IsString()
  birthDate?: string;

  @ApiProperty({ example: 'Pensiunan guru SMA', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
