"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthenService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const redis_service_1 = require("../common/redis.service");
const users_entity_1 = require("../entities/users.entity");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcryptjs"));
let AuthenService = class AuthenService {
    constructor(jwtService, redisService, userRepo) {
        this.jwtService = jwtService;
        this.redisService = redisService;
        this.userRepo = userRepo;
    }
    async register(user_name, password) {
        // 1. Kiểm tra user_name đã tồn tại chưa
        const existingUser = await this.userRepo.findOneBy({ user_name });
        if (existingUser) {
            return {
                result: 1,
                message: 'Tên người dùng đã tồn tại. Vui lòng chọn tên khác.',
            };
        }
        // 2. Hash password và lưu user mới
        const hashed = await bcrypt.hash(password, 10);
        const user = this.userRepo.create({ user_name, user_password: hashed });
        await this.userRepo.save(user);
        return {
            result: 0,
            message: 'Đăng ký thành công',
        };
    }
    async login(user_name, password, browser_id) {
        var _a;
        const user = await this.userRepo.findOneBy({ user_name });
        if (!user)
            throw new common_1.UnauthorizedException('User not found');
        if (!user.user_password)
            throw new common_1.UnauthorizedException('User password not found');
        const match = await bcrypt.compare(password, user.user_password);
        if (!match)
            throw new common_1.UnauthorizedException('Invalid credentials');
        if (!browser_id)
            throw new common_1.UnauthorizedException('Browser ID is required');
        const tokenKey = `token:user:${user.id}:browser:${browser_id}`;
        const payload = {
            user_id: user.id,
            user_name: user.user_name,
            //role: user.role,
            browser_id,
        };
        // lưu Redis
        const redisResult = await this.redisService.set(tokenKey, JSON.stringify(payload), 3600);
        if (redisResult !== 'OK') {
            throw new Error('Failed to store token in Redis');
        }
        const token = this.jwtService.sign({ jti: tokenKey }, {
            secret: (_a = process.env.JWT_SECRET) !== null && _a !== void 0 ? _a : 'your-secret-key',
            expiresIn: '5h',
        });
        await this.userRepo.update(user.id, { last_login: new Date() });
        return {
            result: 0,
            message: 'Login successful',
            data: {
                access_token: token,
            },
        };
    }
};
AuthenService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(users_entity_1.Users)),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        redis_service_1.RedisService,
        typeorm_2.Repository])
], AuthenService);
exports.AuthenService = AuthenService;
