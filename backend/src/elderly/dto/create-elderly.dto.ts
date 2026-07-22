import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateElderlyDto {
  @ApiProperty({ example: 'Bu Siti' })
  @IsString()
  @IsNotEmpty()
  displayName: string;

  @ApiProperty({ example: '1950-05-15', required: false })
  @IsOptional()
  @IsString()
  birthDate?: string;

  @ApiProperty({ example: 'Pensiunan guru', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
