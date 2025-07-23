import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { Restaurant } from '../entities/restaurants.entity';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Restaurants')
@Controller('restaurants')
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all restaurants' })
  @ApiResponse({ status: 200, description: 'List of restaurants.' })
  findAll(): Promise<Restaurant[]> {
    return this.restaurantsService.findAll();
  }

  @Get('/search/:keyword')
  @ApiOperation({ summary: 'Search restaurants by name or food group' })
  @ApiResponse({ status: 200, description: 'List of restaurants.' })
  search(@Param('keyword') keyword: string): Promise<Restaurant[]> {
    return this.restaurantsService.searchRestaurants(keyword);
  }


  @Get(':id')
  @ApiOperation({ summary: 'Get restaurant by id' })
  @ApiResponse({ status: 200, description: 'Restaurant detail.' })
  async findOne(@Param('id') id: number): Promise<{ result: number; message: string; data: Restaurant | null }> {
      const restaurant = await this.restaurantsService.findOne(Number(id));

      if (!restaurant) {
        return {
          result: 1,
          message: `Restaurant with id ${id} not found`,
          data: null,
        };
      }

      return {
        result: 0,
        message: 'Get restaurant detail successfully',
        data: restaurant,
      };
  }

  
}