"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Restaurant = void 0;
const typeorm_1 = require("typeorm");
let Restaurant = class Restaurant {
};
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)()
], Restaurant.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)()
], Restaurant.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)('float')
], Restaurant.prototype, "longitude", void 0);
__decorate([
    (0, typeorm_1.Column)('float')
], Restaurant.prototype, "latitude", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'price_max', type: 'float' })
], Restaurant.prototype, "priceMax", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'price_min', type: 'float' })
], Restaurant.prototype, "priceMin", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'create_date', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
], Restaurant.prototype, "createDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'modify_date', type: 'timestamp', nullable: true })
], Restaurant.prototype, "modifyDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'service_type', type: 'int' })
], Restaurant.prototype, "serviceType", void 0);
__decorate([
    (0, typeorm_1.Column)()
], Restaurant.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'open_hour' })
], Restaurant.prototype, "openHour", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'closed_hour' })
], Restaurant.prototype, "closedHour", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'main_poster' })
], Restaurant.prototype, "mainPoster", void 0);
Restaurant = __decorate([
    (0, typeorm_1.Entity)('restaurants')
], Restaurant);
exports.Restaurant = Restaurant;
