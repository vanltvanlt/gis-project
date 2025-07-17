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
let RestaurantsService = class RestaurantsService {
    constructor(restaurantRepo) {
        this.restaurantRepo = restaurantRepo;
    }
    async findAll() {
        return this.restaurantRepo.find({ relations: ['group'] });
    }
    async searchRestaurants(keyword) {
        return this.restaurantRepo
            .createQueryBuilder('restaurant')
            .leftJoinAndSelect('restaurant.group', 'foodGroup') // join FoodGroup
            .where('restaurant.name ILIKE :keyword', { keyword: `%${keyword}%` })
            .orWhere('foodGroup.groupName ILIKE :keyword', { keyword: `%${keyword}%` })
            .getMany();
    }
    async findOne(id) {
        return this.restaurantRepo.findOne({
            where: { id },
            relations: ['group'],
        });
    }
    async create(data) {
        const restaurant = this.restaurantRepo.create(data);
        return this.restaurantRepo.save(restaurant);
    }
    async update(id, data) {
        await this.restaurantRepo.update(id, data);
        return this.findOne(id);
    }
    async remove(id) {
        await this.restaurantRepo.delete(id);
    }
};
RestaurantsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(restaurants_entity_1.Restaurant)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], RestaurantsService);
exports.RestaurantsService = RestaurantsService;
