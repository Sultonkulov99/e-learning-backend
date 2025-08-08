import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { SmsService } from '../global/services/sms.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { EVerificationTypes, ICheckOtp } from '../types/verification';
import { generateOtp } from '../utils/random';
import { secToMills } from '../utils/time';
import { SendOtpDto, VerifyOtpDto } from './dto/verification.dto';
import { IOTPCachePayload } from '../types/common/cache';

@Injectable()
export class VerificationService {
  constructor(
    private prisma: PrismaService,
    private smsService: SmsService,
    @Inject(CACHE_MANAGER) private cacheStore: Cache,
  ) {}

  public getKey(
    type: EVerificationTypes,
    phone: string,
    confirmation?: boolean,
  ) {
    const storeKeys: Record<EVerificationTypes, string> = {
      [EVerificationTypes.REGISTER]: 'reg_',
      [EVerificationTypes.RESET_PASSWORD]: 'respass_',
      [EVerificationTypes.EDIT_PHONE]: 'edph_',
    };
    let key = storeKeys[type];
    if (confirmation) {
      key += 'cfm_';
    }
    key += phone;
    return key;
  }

  private getMessage(type: EVerificationTypes, otp: string) {
    switch (type) {
      case EVerificationTypes.REGISTER:
        return `IT Live platformasidan ro'yxatdan o'tish uchun tasdiqlash kodi: ${otp}. Kodni hech kimga bermang!`;
      case EVerificationTypes.RESET_PASSWORD:
        return `IT Live platformasida parolingizni tiklash uchun tasdiqlash kodi: ${otp}. Kodni hech kimga bermang!`;
      case EVerificationTypes.EDIT_PHONE:
        return `IT Live platformasida telefoningizni o'zgartirish uchun tasdiqlash kodi: ${otp}. Kodni hech kimga bermang!`;
    }
  }

  private async throwIfUserExists(phone: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        phone: phone,
      },
    });
    if (user) {
      throw new HttpException('Phone already used', HttpStatus.BAD_REQUEST);
    }
    return user;
  }

  private async throwIfUserNotExists(phone: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        phone: phone,
      },
    });
    if (!user) {
      throw new HttpException('User not found!', HttpStatus.NOT_FOUND);
    }
    return user;
  }

  async sendOtp(payload: SendOtpDto) {
    const { type, phone } = payload;
    const key = this.getKey(type, phone);
    const session = await this.cacheStore.get(key);

    if (session) {
      throw new HttpException(
        'Code already sent to user',
        HttpStatus.BAD_REQUEST,
      );
    }

    switch (type) {
      case EVerificationTypes.REGISTER:
        await this.throwIfUserExists(phone);
        break;
      case EVerificationTypes.EDIT_PHONE:
        await this.throwIfUserExists(phone);
        break;
      case EVerificationTypes.RESET_PASSWORD:
        await this.throwIfUserNotExists(phone);
        break;
    }

    const otp = generateOtp();
    await this.cacheStore.set(
      key,
      {
        otp,
      },
      secToMills(120),
    );
    await this.smsService.sendSMS(this.getMessage(type, otp), phone);
    return { message: 'Confirmation code sent' };
  }

  async verifyOtp(payload: VerifyOtpDto) {
    const { type, phone, otp } = payload;
    const session = await this.cacheStore.get<IOTPCachePayload>(
      this.getKey(type, phone),
    );

    if (!session) {
      throw new HttpException('OTP expired!', HttpStatus.BAD_REQUEST);
    }

    if (otp !== session.otp) {
      throw new HttpException('Invalid OTP!', HttpStatus.BAD_REQUEST);
    }

    await this.cacheStore.del(this.getKey(type, phone));
    await this.cacheStore.set(
      this.getKey(type, phone, true),
      {
        otp,
      },
      secToMills(300),
    );

    return {
      success: true,
      message: 'Verified',
    };
  }

  public async checkConfirmOtp(payload: ICheckOtp) {
    const { type, phone, otp } = payload;
    const session = await this.cacheStore.get<IOTPCachePayload>(
      this.getKey(type, phone, true),
    );

    if (!session) {
      throw new HttpException('Session expired!', HttpStatus.BAD_REQUEST);
    }

    if (otp !== session.otp) {
      throw new HttpException('Invalid OTP', HttpStatus.BAD_REQUEST);
    }

    await this.cacheStore.del(this.getKey(type, phone, true));
    return true;
  }
}
