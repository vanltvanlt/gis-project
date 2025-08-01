import { Injectable, UnauthorizedException } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RedisService } from '../common/redis.service';
import { Users } from '../entities/users.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
@Injectable()
export class AuthenService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly redisService: RedisService,
    @InjectRepository(Users)
    private userRepo: Repository<Users>,
  ) {}

  async register(user_name: string, password: string) {
    // 1. Kiểm tra user_name đã tồn tại chưa
    const existingUser = await this.userRepo.findOneBy({ user_name });
    if (existingUser) {
      return {
        result: 1,
        message: 'Tên người dùng đã tồn tại. Vui lòng chọn tên khác.',
      };
    }

    // 2. Hash password và lưu user mới
    const hashed = await bcrypt.hash(password, 10);
    const user = this.userRepo.create({ user_name, user_password: hashed });
    await this.userRepo.save(user);

    return {
      result: 0,
      message: 'Đăng ký thành công',
    };
  }

async login(user_name: string, password: string, browser_id: string) {
  const user = await this.userRepo.findOneBy({ user_name });
  if (!user) throw new UnauthorizedException('User not found');
  if (!user.user_password) throw new UnauthorizedException('User password not found');
  const match = await bcrypt.compare(password, user.user_password);
  if (!match) throw new UnauthorizedException('Invalid credentials');
  if (!browser_id) throw new UnauthorizedException('Browser ID is required');

  const tokenKey = `token:user:${user.id}:browser:${browser_id}`;

  const payload = {
    user_id: user.id,
    user_name: user.user_name,
    //role: user.role,
    browser_id,
  };

  // lưu Redis
  const redisResult = await this.redisService.set(tokenKey, JSON.stringify(payload), 3600);

  if (redisResult !== 'OK') {
    throw new Error('Failed to store token in Redis');
  }

  const token = this.jwtService.sign(
    { jti: tokenKey },
     {
    secret: process.env.JWT_SECRET ?? 'your-secret-key',
    expiresIn: '5h',
  },
  );

  await this.userRepo.update(user.id, { last_login: new Date() });

  return {
    result: 0,
    message: 'Login successful',
    data: {
      access_token: token,
    },
  };
}

}
