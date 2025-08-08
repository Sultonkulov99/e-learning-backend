import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
import { AuthModule } from './auth/auth.module';
import { ProfileModule } from './profile/profile.module';
import { VerificationModule } from './verification/verification.module';
import { FilesModule } from './files/files.module';
import { CoursesModule } from './courses/courses.module';
import { LessonsModule } from './lessons/lessons.module';
import { PurchasedCoursesModule } from './purchased-courses/purchased-courses.module';
import { ExamsModule } from './exams/exams.module';
import { UsersModule } from './users/users.module';
import { HomeworkModule } from './homework/homework.module';
import { ContactModule } from './contact/contact.module';
import { QuestionsModule } from './questions/questions.module';
import { PaymentsModule } from './payments/payments.module';
import { CacheModuleConfig } from './global/config/cache-module.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    CacheModule.registerAsync({
      isGlobal: true,
      useClass: CacheModuleConfig,
    }),
    AuthModule,
    VerificationModule,
    ProfileModule,
    CoursesModule,
    PurchasedCoursesModule,
    LessonsModule,
    ExamsModule,
    HomeworkModule,
    QuestionsModule,
    UsersModule,
    PaymentsModule,
    ContactModule,
    FilesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
