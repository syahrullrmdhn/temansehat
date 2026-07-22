import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AdherenceService } from './adherence.service';
import { CreateAdherenceDto } from './dto/create-adherence.dto';

@ApiTags('Adherence')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('adherence')
export class AdherenceController {
  constructor(private adherenceService: AdherenceService) {}

  @Post()
  @ApiOperation({ summary: 'Record medication adherence' })
  async create(@Body() dto: CreateAdherenceDto) {
    return this.adherenceService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get adherence records with filters' })
  @ApiQuery({ name: 'elderlyProfileId', required: true })
  @ApiQuery({ name: 'from', required: false })
  @ApiQuery({ name: 'to', required: false })
  async findAll(
    @Query('elderlyProfileId') elderlyProfileId: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.adherenceService.findAll(elderlyProfileId, from, to);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get adherence statistics' })
  @ApiQuery({ name: 'elderlyProfileId', required: true })
  @ApiQuery({ name: 'period', enum: ['weekly', 'monthly'] })
  async getStats(
    @Query('elderlyProfileId') elderlyProfileId: string,
    @Query('period') period: 'weekly' | 'monthly',
  ) {
    return this.adherenceService.getStats(elderlyProfileId, period);
  }
}
