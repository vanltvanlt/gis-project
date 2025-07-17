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
exports.FoodGroup = void 0;
const typeorm_1 = require("typeorm");
const restaurants_entity_1 = require("./restaurants.entity");
let FoodGroup = class FoodGroup {
};
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], FoodGroup.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'group_name', type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], FoodGroup.prototype, "groupName", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => restaurants_entity_1.Restaurant, (restaurant) => restaurant.group),
    __metadata("design:type", Array)
], FoodGroup.prototype, "restaurants", void 0);
FoodGroup = __decorate([
    (0, typeorm_1.Entity)('food_group')
], FoodGroup);
exports.FoodGroup = FoodGroup;
