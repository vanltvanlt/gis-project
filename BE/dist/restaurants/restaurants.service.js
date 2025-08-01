"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RestaurantsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const restaurants_entity_1 = require("../entities/restaurants.entity");
const food_group_entity_1 = require("../entities/food-group.entity");
const image_entity_1 = require("../entities/image.entity");
const reviews_entity_1 = require("../entities/reviews.entity");
let RestaurantsService = class RestaurantsService {
    constructor(restaurantRepo, foodGroupRepo, galleryRepo, reviewRepo) {
        this.restaurantRepo = restaurantRepo;
        this.foodGroupRepo = foodGroupRepo;
        this.galleryRepo = galleryRepo;
        this.reviewRepo = reviewRepo;
    }
    async findAll() {
        return this.restaurantRepo.find({ relations: ['group'] });
    }
    async getAllFoodGroups() {
        try {
            const data = await this.foodGroupRepo.find();
            return {
                result: 0,
                message: 'Food groups fetched successfully',
                data: data,
            };
        }
        catch (error) {
            console.error('Error fetching food groups:', error);
            throw new Error('Could not fetch food groups');
        }
    }
    async searchRestaurants(keyword, groupId) {
        const query = this.restaurantRepo
            .createQueryBuilder('restaurant')
            .leftJoinAndSelect('restaurant.group', 'foodGroup')
            .where(new typeorm_2.Brackets(qb => {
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
    async findOne(id) {
        return this.restaurantRepo.findOne({
            where: { id },
            // relations: ['group'],
        });
    }
    async getGalleryByRestaurantId(restaurantId) {
        return this.galleryRepo.find({
            where: { restaurants_id: restaurantId },
            order: { image_id: 'ASC' }, // Sắp xếp theo image_id tăng dần
        });
    }
    async getReviewsByRestaurantId(restaurantId) {
        return this.reviewRepo.find({
            where: { restaurant_id: restaurantId,
                comment: (0, typeorm_2.Not)((0, typeorm_2.IsNull)()),
            },
            order: { review_time: 'DESC', },
            take: 10, // Giới hạn số lượng review trả về
        });
    }
    async createReview(dto, user) {
        const now = new Date();
        const review = this.reviewRepo.create(Object.assign(Object.assign({}, dto), { user_id: user.user_id, user_name: user.user_name, review_time: now.toISOString() }));
        return await this.reviewRepo.save(review);
    }
};
RestaurantsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(restaurants_entity_1.Restaurant)),
    __param(1, (0, typeorm_1.InjectRepository)(food_group_entity_1.FoodGroup)),
    __param(2, (0, typeorm_1.InjectRepository)(image_entity_1.Images)),
    __param(3, (0, typeorm_1.InjectRepository)(reviews_entity_1.Reviews)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], RestaurantsService);
exports.RestaurantsService = RestaurantsService;
