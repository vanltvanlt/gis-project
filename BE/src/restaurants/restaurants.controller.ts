import { Controller, Get, Post, Body, Param, Put, Delete, Query, UseGuards } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { Restaurant } from '../entities/restaurants.entity';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { ResponseDto } from '../dto/response.dto';
import { Images } from '../entities/image.entity';
import { JwtAuthGuard } from '../authen/jwt-auth.guard';
import { Request } from 'express';
import { Request as ReqDecorator } from '@nestjs/common'; // để tránh đụng tên
import { CreateReviewDto } from '../dto/create-review.dto';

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

  @Get('/search')
  @ApiOperation({ summary: 'Search restaurants by name or food group' })
  @ApiResponse({ status: 200, description: 'List of restaurants.' })
  async search(
    @Query('keyword') keyword: string,
    @Query('group_id') groupId?: string, // vì query string là string
  ): Promise<any> {
    try {
      const parsedGroupId = groupId ? parseInt(groupId, 10) : undefined;
      const data = await this.restaurantsService.searchRestaurants(keyword, parsedGroupId);
      return ResponseDto.success(data, 'Search results');
    } catch (error) {
      return ResponseDto.success([], 'failed');
    }
    
  }

  @Get('/food-group')
  @ApiOperation({ summary: 'Get food group' })
  @ApiResponse({ status: 200, description: 'Get food group.' })
  async getAllFoodGroup(): Promise<{ result: number; message: string; data: any }> {
    return await this.restaurantsService.getAllFoodGroups();
  }


  @Get('/detail/:id')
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


  @Get('/gallery/:id')
  @ApiOperation({ summary: 'Get restaurant gallery by restaurant id' }) 
  @ApiResponse({ status: 200, description: 'Gallery images of the restaurant.' })
  async getGalleryByRestaurantId(@Param('id') id: number): Promise<{ result: number; message: string; data: Images[] }> {
    const images = await this.restaurantsService.getGalleryByRestaurantId(Number(id));

    if (!images || images.length === 0) {
      return {
        result: 1,
        message: `No images found for restaurant with id ${id}`,
        data: [],
      };
    }

    return {
      result: 0,
      message: 'Get restaurant gallery successfully',
      data: images,
    };
  }

  @Get('/reviews/:id')
  @ApiOperation({ summary: 'Get reviews by restaurant id' })
  @ApiResponse({ status: 200, description: 'List of reviews for the restaurant.' })
  async getReviewsByRestaurantId(@Param('id') id: number): Promise<{ result: number; message: string; data: any }> {
    const reviews = await this.restaurantsService.getReviewsByRestaurantId(Number(id));     
    if (!reviews || reviews.length === 0) {
      return {
        result: 1,  
        message: `No reviews found for restaurant with id ${id}`,
        data: [],
      };
    } 
    return {
      result: 0,
      message: 'Get reviews successfully',
      data: reviews,
    };
  } 


  @Get('/secure')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Protected API - cần token' })
  getSecureData(@ReqDecorator() req: Request) {
     const user = (req as any).user; // tạm thời cast để tránh lỗi TS
    console.log('User from request:', user);
  return {
    message: `Hello ${user.user_name}, this is a protected endpoint`,
    user_id: user.user_id,
  };
  }

  @Post('/reviews/create')
  @UseGuards(JwtAuthGuard)
  @ApiBody({
  description: 'Dữ liệu đánh giá từ người dùng',
  type: CreateReviewDto,
  schema: {
    example: {
      restaurant_id: 1,
      rating: 4.5,
      comment: 'Quán ăn sạch sẽ, phục vụ nhiệt tình',
    },
  },
})
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Protected API - cần token' })
  async create(@Body() dto: CreateReviewDto, @ReqDecorator() req:Request) {
     const user = (req as any).user;
    return this.restaurantsService.createReview(dto, user);
  }

  
}