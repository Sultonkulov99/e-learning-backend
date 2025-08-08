import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsMobilePhone, IsString } from 'class-validator';
import { EVerificationTypes } from '../../types/verification';

export class SendOtpDto {
  @ApiProperty({
    enum: EVerificationTypes,
  })
  @IsEnum(EVerificationTypes)
  type: EVerificationTypes;

  @ApiProperty({
    example: '+998902400025',
  })
  @IsMobilePhone('uz-UZ')
  @IsString()
  phone: string;
}

export class VerifyOtpDto extends SendOtpDto {
  @ApiProperty({
    example: '000000',
  })
  @IsString()
  otp: string;
}
