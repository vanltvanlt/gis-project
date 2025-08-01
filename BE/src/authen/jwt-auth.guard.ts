import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RedisService } from '../common/redis.service';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly redisService: RedisService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing or invalid token');
    }

    const token = authHeader.replace('Bearer ', '').trim();

    try {
      const decoded = this.jwtService.verify(token,{
        secret: process.env.JWT_SECRET ?? 'your-secret-key',
        });
      const redisKey = decoded.jti;
        console.log('Redis Key:', redisKey);
         console.log('Decoded Token:', decoded);
      // check Redis
      const redisValue = await this.redisService.get(redisKey);
      if (!redisValue) {
        throw new UnauthorizedException('Session expired or invalid');
      }

      const userPayload = JSON.parse(redisValue);
      request.user = userPayload;

      return true;
    } catch (err) {
        console.error('Token verification error:', err);
      throw new UnauthorizedException('Token verification failed');
    }
  }
}
