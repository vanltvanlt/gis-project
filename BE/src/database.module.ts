import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: parseInt(configService.get('DB_FOODMAP_PORT') ?? '5432', 10),
        username: configService.get('DB_FOODMAP_USER'),
        password: configService.get('DB_FOODMAP_PASS'),
        database: configService.get('DB_FOODMAP_NAME'),
        autoLoadEntities: true,
        // synchronize: true,
        logging:true,
      }),
      inject: [ConfigService],
    }),
  ],
})
export class DatabaseModule {}