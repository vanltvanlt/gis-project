import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { Restaurant } from '../entities/restaurants.entity';
import { FoodGroup } from '../entities/food-group.entity';
import { Images } from '../entities/image.entity';

@Injectable()
export class RestaurantsService {
  constructor(
    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,

     @InjectRepository(FoodGroup)
    private readonly foodGroupRepo: Repository<FoodGroup>,

    @InjectRepository(Images)
    private readonly galleryRepo: Repository<Images>,
  ) {}

  async findAll(): Promise<Restaurant[]> {
    return this.restaurantRepo.find({ relations: ['group'] });
  }

   async getAllFoodGroups() {
    try {
      const data = await this.foodGroupRepo.find();
      return {
        result: 0,
        message: 'Food groups fetched successfully',
        data: data,
      }
    } catch (error) {
      console.error('Error fetching food groups:', error);
      throw new Error('Could not fetch food groups');
      
    }
    
  }

  async searchRestaurants(keyword: string, groupId?:number): Promise<Restaurant[]> {
      const query = this.restaurantRepo
      .createQueryBuilder('restaurant')
      .leftJoinAndSelect('restaurant.group', 'foodGroup')
      .where(new Brackets(qb => {
        qb.where('restaurant.name ILIKE :keyword', { keyword: `%${keyword}%` })
          .orWhere('foodGroup.groupName ILIKE :keyword', { keyword: `%${keyword}%` });
      }))
      .andWhere('restaurant.latitude IS NOT NULL')
      .andWhere('restaurant.longitude IS NOT NULL');

      if (groupId) {
        query.andWhere('foodGroup.id = :groupId', { groupId });
      }

      return await query.getMany();
  }

  async findOne(id: number): Promise<Restaurant | null> {
    return this.restaurantRepo.findOne({
      where: { id },
      // relations: ['group'],
    });
  }

  async getGalleryByRestaurantId(restaurantId: number): Promise<Images[]> {
    return this.galleryRepo.find({
      where: { restaurants_id: restaurantId },
      order: { image_id: 'ASC' }, // Sắp xếp theo image_id tăng dần
    });
  }
  
}