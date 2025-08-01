import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, IsNull, Not, Repository } from 'typeorm';
import { Restaurant } from '../entities/restaurants.entity';
import { FoodGroup } from '../entities/food-group.entity';
import { Images } from '../entities/image.entity';
import { Reviews } from '../entities/reviews.entity';
import { CreateReviewDto } from '../dto/create-review.dto';

@Injectable()
export class RestaurantsService {
  constructor(
    @InjectRepository(Restaurant)
    private readonly restaurantRepo: Repository<Restaurant>,

     @InjectRepository(FoodGroup)
    private readonly foodGroupRepo: Repository<FoodGroup>,

    @InjectRepository(Images)
    private readonly galleryRepo: Repository<Images>,

    @InjectRepository(Reviews)
    private readonly reviewRepo: Repository<Reviews>,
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


  async getReviewsByRestaurantId(restaurantId: number): Promise<Reviews[]> {
    return this.reviewRepo.find({
      where: { restaurant_id: restaurantId,
                comment: Not(IsNull()),
       },
      order: { review_time: 'DESC',  }, // Sắp xếp theo image_id tăng dần
      take: 10, // Giới hạn số lượng review trả về
    });
  }

   async createReview(dto: CreateReviewDto, user: any) {
    const now = new Date();
    const review = this.reviewRepo.create({
      ...dto,
      user_id: user.user_id,
      user_name: user.user_name,
      review_time: now.toISOString(),
    });

    return await this.reviewRepo.save(review);
  }
  
}