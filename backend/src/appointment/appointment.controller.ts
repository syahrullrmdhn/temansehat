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
import { AppointmentService } from './appointment.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@ApiTags('Appointments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('appointments')
export class AppointmentController {
  constructor(private appointmentService: AppointmentService) {}

  @Get()
  @ApiOperation({ summary: 'List appointments for an elderly profile' })
  @ApiQuery({ name: 'elderlyProfileId', required: true })
  async findAll(
    @Query('elderlyProfileId') elderlyProfileId: string,
    @Req() req: Request,
  ) {
    const user = req.user as any;
    return this.appointmentService.findAll(elderlyProfileId, user.id, user.role);
  }

  @Post()
  @ApiOperation({ summary: 'Create an appointment' })
  async create(@Req() req: Request, @Body() dto: CreateAppointmentDto) {
    const user = req.user as any;
    return this.appointmentService.create(user.id, user.role, dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get appointment detail' })
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const user = req.user as any;
    return this.appointmentService.findOne(id, user.id, user.role);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update appointment' })
  async update(
    @Param('id') id: string,
    @Req() req: Request,
    @Body() dto: UpdateAppointmentDto,
  ) {
    const user = req.user as any;
    return this.appointmentService.update(id, user.id, user.role, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete appointment' })
  async remove(@Param('id') id: string, @Req() req: Request) {
    const user = req.user as any;
    return this.appointmentService.remove(id, user.id, user.role);
  }
}
