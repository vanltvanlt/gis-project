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
exports.RestaurantsController = void 0;
const common_1 = require("@nestjs/common");
const restaurants_service_1 = require("./restaurants.service");
const swagger_1 = require("@nestjs/swagger");
const response_dto_1 = require("../dto/response.dto");
const jwt_auth_guard_1 = require("../authen/jwt-auth.guard");
const common_2 = require("@nestjs/common"); // để tránh đụng tên
const create_review_dto_1 = require("../dto/create-review.dto");
let RestaurantsController = class RestaurantsController {
    constructor(restaurantsService) {
        this.restaurantsService = restaurantsService;
    }
    findAll() {
        return this.restaurantsService.findAll();
    }
    async search(keyword, groupId) {
        try {
            const parsedGroupId = groupId ? parseInt(groupId, 10) : undefined;
            const data = await this.restaurantsService.searchRestaurants(keyword, parsedGroupId);
            return response_dto_1.ResponseDto.success(data, 'Search results');
        }
        catch (error) {
            return response_dto_1.ResponseDto.success([], 'failed');
        }
    }
    async getAllFoodGroup() {
        return await this.restaurantsService.getAllFoodGroups();
    }
    async findOne(id) {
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
    async getGalleryByRestaurantId(id) {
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
    async getReviewsByRestaurantId(id) {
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
    getSecureData(req) {
        const user = req.user; // tạm thời cast để tránh lỗi TS
        console.log('User from request:', user);
        return {
            message: `Hello ${user.user_name}, this is a protected endpoint`,
            user_id: user.user_id,
        };
    }
    async create(dto, req) {
        const user = req.user;
        return this.restaurantsService.createReview(dto, user);
    }
};
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all restaurants' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of restaurants.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RestaurantsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('/search'),
    (0, swagger_1.ApiOperation)({ summary: 'Search restaurants by name or food group' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of restaurants.' }),
    __param(0, (0, common_1.Query)('keyword')),
    __param(1, (0, common_1.Query)('group_id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], RestaurantsController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('/food-group'),
    (0, swagger_1.ApiOperation)({ summary: 'Get food group' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Get food group.' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RestaurantsController.prototype, "getAllFoodGroup", null);
__decorate([
    (0, common_1.Get)('/detail/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get restaurant by id' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Restaurant detail.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RestaurantsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('/gallery/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get restaurant gallery by restaurant id' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Gallery images of the restaurant.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RestaurantsController.prototype, "getGalleryByRestaurantId", null);
__decorate([
    (0, common_1.Get)('/reviews/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get reviews by restaurant id' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'List of reviews for the restaurant.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RestaurantsController.prototype, "getReviewsByRestaurantId", null);
__decorate([
    (0, common_1.Get)('/secure'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({ summary: 'Protected API - cần token' }),
    __param(0, (0, common_2.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], RestaurantsController.prototype, "getSecureData", null);
__decorate([
    (0, common_1.Post)('/reviews/create'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBody)({
        description: 'Dữ liệu đánh giá từ người dùng',
        type: create_review_dto_1.CreateReviewDto,
        schema: {
            example: {
                restaurant_id: 1,
                rating: 4.5,
                comment: 'Quán ăn sạch sẽ, phục vụ nhiệt tình',
            },
        },
    }),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({ summary: 'Protected API - cần token' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_2.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_review_dto_1.CreateReviewDto, Object]),
    __metadata("design:returntype", Promise)
], RestaurantsController.prototype, "create", null);
RestaurantsController = __decorate([
    (0, swagger_1.ApiTags)('Restaurants'),
    (0, common_1.Controller)('restaurants'),
    __metadata("design:paramtypes", [restaurants_service_1.RestaurantsService])
], RestaurantsController);
exports.RestaurantsController = RestaurantsController;
