import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ScheduleService } from './schedule.service';

@ApiTags('Schedule')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('schedule')
export class ScheduleController {
  constructor(private scheduleService: ScheduleService) {}

  @Get('today')
  @ApiOperation({ summary: "Get today's medication schedule with adherence status" })
  @ApiQuery({ name: 'elderlyProfileId', required: true })
  async getToday(
    @Query('elderlyProfileId') elderlyProfileId: string,
    @Req() req: Request,
  ) {
    const user = req.user as any;
    return this.scheduleService.getTodaySchedule(
      elderlyProfileId,
      user.id,
      user.role,
    );
  }

  @Get('now')
  @ApiOperation({ summary: 'Get medications due now (within 30 min window)' })
  @ApiQuery({ name: 'elderlyProfileId', required: true })
  async getNow(
    @Query('elderlyProfileId') elderlyProfileId: string,
    @Req() req: Request,
  ) {
    const user = req.user as any;
    return this.scheduleService.getNowSchedule(
      elderlyProfileId,
      user.id,
      user.role,
    );
  }
}
