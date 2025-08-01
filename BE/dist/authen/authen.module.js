"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthenModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const users_entity_1 = require("../entities/users.entity");
const redis_service_1 = require("../common/redis.service");
const jwt_strategy_1 = require("../common/jwt.strategy");
const authen_service_1 = require("./authen.service");
const authen_controller_1 = require("./authen.controller");
const jwt_1 = require("@nestjs/jwt");
let AuthenModule = class AuthenModule {
};
AuthenModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([users_entity_1.Users]),
            jwt_1.JwtModule.register({
                secret: process.env.JWT_SECRET || 'your-secret-key',
                signOptions: { expiresIn: '5h' },
            }),
        ],
        controllers: [authen_controller_1.AuthenController],
        providers: [authen_service_1.AuthenService, jwt_strategy_1.JwtStrategy, redis_service_1.RedisService],
        exports: [authen_service_1.AuthenService, jwt_1.JwtModule, redis_service_1.RedisService],
    })
], AuthenModule);
exports.AuthenModule = AuthenModule;
