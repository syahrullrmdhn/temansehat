import { IsEmail, IsNotEmpty, IsString, MinLength, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateElderlyAccountDto {
  @ApiProperty({ example: 'Bu Siti' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'siti@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: '1950-05-15', required: false })
  @IsOptional()
  @IsString()
  birthDate?: string;

  @ApiProperty({ example: 'Pensiunan guru', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
