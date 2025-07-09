import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { Restaurant } from '../entities/restaurants.entity';

@Controller('restaurants')
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Get()
  findAll(): Promise<Restaurant[]> {
    return this.restaurantsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Restaurant | null> {
    return this.restaurantsService.findOne(Number(id));
  }

  @Post()
  create(@Body() data: Partial<Restaurant>): Promise<Restaurant> {
    return this.restaurantsService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: Partial<Restaurant>): Promise<Restaurant | null> {
    return this.restaurantsService.update(Number(id), data);
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.restaurantsService.remove(Number(id));
  }
}