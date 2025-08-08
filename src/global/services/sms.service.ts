import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import axios, { AxiosResponse } from 'axios';
import { SMSPayload, SMSSendResponse } from '../../types/sms';

@Injectable()
export class SmsService {
  private readonly TOKEN = process.env.SMS_TOKEN;
  private readonly $from = process.env.SMS_FROM;
  private readonly URL = process.env.SMS_URL;
  private readonly USERNAME = process.env.SMS_LOGIN;
  private readonly CALLBACK_URL = process.env.SMS_CALLBACK_URL;

  private $axios = axios.create({
    baseURL: this.URL,
  });

  public async sendSMS(message: string, to: string) {
    try {
      const { data } = await this.$axios.post<{ data: { token: string } }>(
        '/auth/login',
        {
          email: this.USERNAME,
          password: this.TOKEN,
        },
      );
      await this.$axios.post<any, AxiosResponse<SMSSendResponse>, SMSPayload>(
        '/message/sms/send',
        {
          from: this.$from,
          message,
          mobile_phone: to.replace(/[\\s+]/g, ''),
          callback_url: this.CALLBACK_URL,
        },
        {
          headers: {
            Authorization: 'Bearer ' + data.data.token,
          },
        },
      );
      return true;
    } catch (err) {
      throw new HttpException(
        'SMS Service: ' + err.response.statusText,
        err.response.status || HttpStatus.BAD_REQUEST,
      );
    }
  }
}
