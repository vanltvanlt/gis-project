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
    return this.restaurantRepo.find({ relations: ['group', 'images'] });
  }

  async findOne(id: number): Promise<Restaurant | null> {
    return this.restaurantRepo.findOne({
      where: { id },
      relations: ['group', 'images'],
    });
  }

  async create(data: Partial<Restaurant>): Promise<Restaurant> {
    const restaurant = this.restaurantRepo.create(data);
    return this.restaurantRepo.save(restaurant);
  }

  async update(id: number, data: Partial<Restaurant>): Promise<Restaurant | null> {
    await this.restaurantRepo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.restaurantRepo.delete(id);
  }
}