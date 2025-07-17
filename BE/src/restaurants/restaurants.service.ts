import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Restaurant } from '../entities/restaurants.entity';

@Injectable()
export class RestaurantsService {
  constructor(
    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,
  ) {}

  async findAll(): Promise<Restaurant[]> {
    return this.restaurantRepo.find({ relations: ['group'] });
  }

  async searchRestaurants(keyword: string): Promise<Restaurant[]> {
    return this.restaurantRepo
      .createQueryBuilder('restaurant')
      .leftJoinAndSelect('restaurant.group', 'foodGroup') // join FoodGroup
      .where('restaurant.name ILIKE :keyword', { keyword: `%${keyword}%` })
      .orWhere('foodGroup.groupName ILIKE :keyword', { keyword: `%${keyword}%` })
      .getMany();
  }

  async findOne(id: number): Promise<Restaurant | null> {
    return this.restaurantRepo.findOne({
      where: { id },
      // relations: ['group'],
    });
  }

  
}