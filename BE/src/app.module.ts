import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database.module';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { AuthenModule } from './authen/authen.module';

@Module({
  imports: [
    RestaurantsModule,
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    AuthenModule,
    // ...other modules
  ],
  // controllers, providers...
})
export class AppModule {}