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
import { MedicationService } from './medication.service';
import { CreateMedicationDto } from './dto/create-medication.dto';
import { UpdateMedicationDto } from './dto/update-medication.dto';

@ApiTags('Medications')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('medications')
export class MedicationController {
  constructor(private medicationService: MedicationService) {}

  @Get()
  @ApiOperation({ summary: 'List medications for an elderly profile' })
  @ApiQuery({ name: 'elderlyProfileId', required: true })
  async findAll(
    @Query('elderlyProfileId') elderlyProfileId: string,
    @Req() req: Request,
  ) {
    const user = req.user as any;
    return this.medicationService.findAll(elderlyProfileId, user.id, user.role);
  }

  @Post()
  @ApiOperation({ summary: 'Create a medication with schedule times' })
  async create(@Req() req: Request, @Body() dto: CreateMedicationDto) {
    const user = req.user as any;
    return this.medicationService.create(user.id, user.role, dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get medication detail with schedule times' })
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const user = req.user as any;
    return this.medicationService.findOne(id, user.id, user.role);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update medication' })
  async update(
    @Param('id') id: string,
    @Req() req: Request,
    @Body() dto: UpdateMedicationDto,
  ) {
    const user = req.user as any;
    return this.medicationService.update(id, user.id, user.role, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete medication' })
  async remove(@Param('id') id: string, @Req() req: Request) {
    const user = req.user as any;
    return this.medicationService.remove(id, user.id, user.role);
  }
}
