import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery, ApiProperty } from '@nestjs/swagger';
import { Request } from 'express';
import { IsString, IsNotEmpty } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { NotificationService } from './notification.service';

class SubscribeDto {
  @ApiProperty({ example: 'https://fcm.googleapis.com/fcm/send/...' })
  @IsString()
  @IsNotEmpty()
  endpoint: string;

  @ApiProperty({ example: 'BNcR...' })
  @IsString()
  @IsNotEmpty()
  p256dh: string;

  @ApiProperty({ example: 'Xlhq...' })
  @IsString()
  @IsNotEmpty()
  auth: string;
}

@ApiTags('Notifications')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('notifications')
export class NotificationController {
  constructor(private notificationService: NotificationService) {}

  @Post('subscribe')
  @ApiOperation({ summary: 'Save push subscription' })
  async subscribe(@Req() req: Request, @Body() dto: SubscribeDto) {
    const user = req.user as any;
    return this.notificationService.subscribe(user.id, dto.endpoint, {
      p256dh: dto.p256dh,
      auth: dto.auth,
    });
  }

  @Get('missed')
  @ApiOperation({ summary: 'Get missed medications for caregiver' })
  @ApiQuery({ name: 'elderlyProfileId', required: true })
  async getMissed(@Query('elderlyProfileId') elderlyProfileId: string) {
    return this.notificationService.getMissedMedications(elderlyProfileId);
  }
}
