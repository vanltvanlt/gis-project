import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from '../entities/users.entity';
import { RedisService } from '../common/redis.service';
import { JwtStrategy } from '../common/jwt.strategy';
import { AuthenService } from './authen.service';
import { AuthenController } from './authen.controller';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'your-secret-key',
      signOptions: { expiresIn: '5h' },
    }),
  ],
  controllers: [AuthenController],
  providers: [AuthenService, JwtStrategy, RedisService],
  exports: [AuthenService, JwtModule, RedisService],
})
export class AuthenModule {}
