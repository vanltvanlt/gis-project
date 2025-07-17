import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Restaurant } from '../entities/restaurants.entity';
import { RestaurantsService } from './restaurants.service';
import { RestaurantsController } from './restaurants.controller';
import { FoodGroup } from '../entities/food-group.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Restaurant,FoodGroup])],
  providers: [RestaurantsService],
  controllers: [RestaurantsController],
  exports: [TypeOrmModule],
})
export class RestaurantsModule {}