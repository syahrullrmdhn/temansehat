import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { MedicalRecordService } from './medical-record.service';
import { CreateMedicalRecordDto } from './dto/create-medical-record.dto';
import { UpdateMedicalRecordDto } from './dto/update-medical-record.dto';

@ApiTags('Medical Records')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('medical-records')
export class MedicalRecordController {
  constructor(private medicalRecordService: MedicalRecordService) {}

  @Get()
  @ApiOperation({ summary: 'List medical records for an elderly profile' })
  @ApiQuery({ name: 'elderlyProfileId', required: true })
  async findAll(
    @Query('elderlyProfileId') elderlyProfileId: string,
    @Req() req: Request,
  ) {
    const user = req.user as any;
    return this.medicalRecordService.findAll(elderlyProfileId, user.id, user.role);
  }

  @Post()
  @ApiOperation({ summary: 'Create a medical record' })
  async create(@Req() req: Request, @Body() dto: CreateMedicalRecordDto) {
    const user = req.user as any;
    return this.medicalRecordService.create(user.id, user.role, dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a medical record' })
  async update(
    @Param('id') id: string,
    @Req() req: Request,
    @Body() dto: UpdateMedicalRecordDto,
  ) {
    const user = req.user as any;
    return this.medicalRecordService.update(id, user.id, user.role, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a medical record' })
  async remove(@Param('id') id: string, @Req() req: Request) {
    const user = req.user as any;
    return this.medicalRecordService.remove(id, user.id, user.role);
  }
}
