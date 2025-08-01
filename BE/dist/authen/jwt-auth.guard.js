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
exports.JwtAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const redis_service_1 = require("../common/redis.service");
let JwtAuthGuard = class JwtAuthGuard {
    constructor(jwtService, redisService) {
        this.jwtService = jwtService;
        this.redisService = redisService;
    }
    async canActivate(context) {
        var _a;
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers['authorization'];
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new common_1.UnauthorizedException('Missing or invalid token');
        }
        const token = authHeader.replace('Bearer ', '').trim();
        try {
            const decoded = this.jwtService.verify(token, {
                secret: (_a = process.env.JWT_SECRET) !== null && _a !== void 0 ? _a : 'your-secret-key',
            });
            const redisKey = decoded.jti;
            console.log('Redis Key:', redisKey);
            console.log('Decoded Token:', decoded);
            // check Redis
            const redisValue = await this.redisService.get(redisKey);
            if (!redisValue) {
                throw new common_1.UnauthorizedException('Session expired or invalid');
            }
            const userPayload = JSON.parse(redisValue);
            request.user = userPayload;
            return true;
        }
        catch (err) {
            console.error('Token verification error:', err);
            throw new common_1.UnauthorizedException('Token verification failed');
        }
    }
};
JwtAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        redis_service_1.RedisService])
], JwtAuthGuard);
exports.JwtAuthGuard = JwtAuthGuard;
