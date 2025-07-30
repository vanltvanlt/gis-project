import { Injectable, OnModuleInit } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit {
  private client: Redis;

  async onModuleInit() {
    this.client = new Redis({
      host: process.env.REDIS_HOST || '127.0.0.1',
      port: +(process.env.REDIS_PORT || 6379),
    });
  }

  async set(key: string, value: string, ttl = 3600) {
    const result = await this.client.set(key, value, 'EX', ttl);
    return result;
  }

  async get(key: string) {
    return this.client.get(key);
  }
}
