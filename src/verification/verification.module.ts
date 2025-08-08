import { Module } from '@nestjs/common';
import { VerificationService } from './verification.service';
import { VerificationController } from './verification.controller';
import { PrismaService } from '../database/prisma.service';
import { SmsService } from '../global/services/sms.service';

@Module({
  controllers: [VerificationController],
  providers: [VerificationService, PrismaService, SmsService],
})
export class VerificationModule {}
