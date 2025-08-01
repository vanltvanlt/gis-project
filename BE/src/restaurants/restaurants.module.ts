import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Restaurant } from '../entities/restaurants.entity';
import { RestaurantsService } from './restaurants.service';
import { RestaurantsController } from './restaurants.controller';
import { FoodGroup } from '../entities/food-group.entity';
import { Images } from '../entities/image.entity';
import { AuthenModule } from '../authen/authen.module';
import { Reviews } from '../entities/reviews.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Restaurant,FoodGroup,Images,Reviews]), AuthenModule],
  providers: [RestaurantsService],
  controllers: [RestaurantsController],
  exports: [TypeOrmModule],
})
export class RestaurantsModule {}