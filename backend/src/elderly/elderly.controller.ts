import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { ElderlyService } from './elderly.service';
import { CreateElderlyDto } from './dto/create-elderly.dto';
import { UpdateElderlyDto } from './dto/update-elderly.dto';
import { CreateElderlyAccountDto } from './dto/create-elderly-account.dto';

@ApiTags('Elderly Profiles')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('elderly/profiles')
export class ElderlyController {
  constructor(private elderlyService: ElderlyService) {}

  @Get()
  @ApiOperation({ summary: 'List elderly profiles' })
  async findAll(@Req() req: Request) {
    const user = req.user as any;
    return this.elderlyService.findAll(user.id, user.role);
  }

  @Post()
  @Roles('caregiver')
  @ApiOperation({ summary: 'Create an elderly profile (caregiver only)' })
  async create(@Req() req: Request, @Body() dto: CreateElderlyDto) {
    const user = req.user as any;
    return this.elderlyService.create(user.id, dto);
  }

  @Post('create-account')
  @Roles('caregiver')
  @ApiOperation({ summary: 'Create elderly user account and link to caregiver' })
  async createAccount(@Req() req: Request, @Body() dto: CreateElderlyAccountDto) {
    const user = req.user as any;
    return this.elderlyService.createAccount(user.id, dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get elderly profile detail' })
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const user = req.user as any;
    return this.elderlyService.findOne(id, user.id, user.role);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update elderly profile' })
  async update(
    @Param('id') id: string,
    @Req() req: Request,
    @Body() dto: UpdateElderlyDto,
  ) {
    const user = req.user as any;
    return this.elderlyService.update(id, user.id, user.role, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete elderly profile' })
  async remove(@Param('id') id: string, @Req() req: Request) {
    const user = req.user as any;
    return this.elderlyService.remove(id, user.id, user.role);
  }
}
