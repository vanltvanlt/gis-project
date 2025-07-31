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
    (0, common_1.Get)(':id'),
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
RestaurantsController = __decorate([
    (0, swagger_1.ApiTags)('Restaurants'),
    (0, common_1.Controller)('restaurants'),
    __metadata("design:paramtypes", [restaurants_service_1.RestaurantsService])
], RestaurantsController);
exports.RestaurantsController = RestaurantsController;
