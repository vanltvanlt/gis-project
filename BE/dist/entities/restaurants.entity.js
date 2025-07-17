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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Restaurant = void 0;
const typeorm_1 = require("typeorm");
const food_group_entity_1 = require("./food-group.entity");
let Restaurant = class Restaurant {
};
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Restaurant.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], Restaurant.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'float', nullable: true }),
    __metadata("design:type", Number)
], Restaurant.prototype, "longitude", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'float', nullable: true }),
    __metadata("design:type", Number)
], Restaurant.prototype, "latitude", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'price_max', type: 'float', nullable: true }),
    __metadata("design:type", Number)
], Restaurant.prototype, "priceMax", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'price_min', type: 'float', nullable: true }),
    __metadata("design:type", Number)
], Restaurant.prototype, "priceMin", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'create_date',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    }),
    __metadata("design:type", Date)
], Restaurant.prototype, "createDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modify_date', type: 'timestamp', nullable: true }),
    __metadata("design:type", Date)
], Restaurant.prototype, "modifyDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'service_type', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Restaurant.prototype, "serviceType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", String)
], Restaurant.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'open_hour', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], Restaurant.prototype, "openHour", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'closed_hour', type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", String)
], Restaurant.prototype, "closedHour", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'main_poster', type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", String)
], Restaurant.prototype, "mainPoster", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => food_group_entity_1.FoodGroup, (group) => group.restaurants),
    (0, typeorm_1.JoinColumn)({ name: 'id_group' }),
    __metadata("design:type", food_group_entity_1.FoodGroup)
], Restaurant.prototype, "group", void 0);
Restaurant = __decorate([
    (0, typeorm_1.Entity)('restaurants')
], Restaurant);
exports.Restaurant = Restaurant;
