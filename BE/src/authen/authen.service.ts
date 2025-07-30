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
    const hashed = await bcrypt.hash(password, 10);
    const user = this.userRepo.create({ user_name, user_password: hashed });
    await this.userRepo.save(user);
    return { message: 'User registered' };
  }

async login(user_name: string, password: string) {
  if (!password) throw new Error('Password is required');

  const user = await this.userRepo.findOneBy({ user_name });
  if (!user) throw new UnauthorizedException('User not found');
  if (!user.user_password) {
    throw new UnauthorizedException('User password not set');
  }
  const match = await bcrypt.compare(password, user.user_password); // ✅ dùng compare
  if (!match) throw new UnauthorizedException('Invalid credentials');

  const payload = { sub: user.id, user_name: user.user_name };
  const token = this.jwtService.sign(payload);

  await this.userRepo.update(user.id, { last_login: new Date() });
  await this.redisService.set(`user:${user.id}`, JSON.stringify(payload));

  return { access_token: token };
}
}
