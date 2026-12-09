import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../users/users.module.js';
import { LocalStrategy } from './strategies/local.strategy.js';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Env } from '../env.model.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    /*JwtModule.register({
      secret:'my-secret-key',
      signOptions: { expiresIn: '1h'}
    })*/
   JwtModule.registerAsync({
    inject: [ConfigService],
    useFactory: (configService: ConfigService<Env>) => ({
      secret: configService.get('JWT_SECRET', { infer: true}),
      signOptions: { expiresIn: '6d'}
    })
   })
  ],
  providers: [AuthService, LocalStrategy, JwtStrategy],
  controllers: [AuthController]
})
export class AuthModule {}
