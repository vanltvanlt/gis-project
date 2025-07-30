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
exports.AuthenController = void 0;
const common_1 = require("@nestjs/common");
const authen_service_1 = require("./authen.service");
const swagger_1 = require("@nestjs/swagger");
const response_dto_1 = require("../dto/response.dto");
let AuthenController = class AuthenController {
    constructor(authService) {
        this.authService = authService;
    }
    async register(body) {
        try {
            const result = await this.authService.register(body.user_name, body.user_password);
            return response_dto_1.ResponseDto.success(null, result.message);
        }
        catch (err) {
            if (err instanceof Error) {
                return response_dto_1.ResponseDto.error(err.message);
            }
            return response_dto_1.ResponseDto.error('Unknown error');
        }
    }
    async login(body) {
        try {
            const token = await this.authService.login(body.user_name, body.user_password);
            return response_dto_1.ResponseDto.success(token, 'Login successful');
        }
        catch (err) {
            if (err instanceof Error) {
                return response_dto_1.ResponseDto.error(err.message);
            }
            return response_dto_1.ResponseDto.error('Unknown error');
        }
    }
};
__decorate([
    (0, common_1.Post)('register'),
    (0, swagger_1.ApiOperation)({ summary: 'Đăng ký tài khoản' }),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                user_name: { type: 'string', example: 'admin' },
                user_password: { type: 'string', example: '123456' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Đăng ký thành công',
        schema: {
            example: {
                result: 0,
                message: 'User registered',
                data: null,
            },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthenController.prototype, "register", null);
__decorate([
    (0, common_1.Post)('login'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Đăng nhập' }),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                user_name: { type: 'string', example: 'admin' },
                user_password: { type: 'string', example: '123456' },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Trả về JWT access_token',
        schema: {
            example: {
                result: 0,
                message: 'Login successful',
                data: {
                    access_token: 'JWT_TOKEN_HERE',
                },
            },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthenController.prototype, "login", null);
AuthenController = __decorate([
    (0, common_1.Controller)('auth'),
    (0, swagger_1.ApiTags)('Authentication'),
    __metadata("design:paramtypes", [authen_service_1.AuthenService])
], AuthenController);
exports.AuthenController = AuthenController;
