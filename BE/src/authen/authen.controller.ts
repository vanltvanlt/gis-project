import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthenService } from './authen.service';
import { ApiTags, ApiOperation, ApiBody, ApiResponse } from '@nestjs/swagger';
import { ResponseDto } from '../dto/response.dto';

@Controller('auth')
@ApiTags('Authentication')
export class AuthenController {
  constructor(private readonly authService: AuthenService) {}

  @Post('register')
  @ApiOperation({ summary: 'Đăng ký tài khoản' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        user_name: { type: 'string', example: 'admin' },
        user_password: { type: 'string', example: '123456' },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Đăng ký thành công',
    schema: {
      example: {
        result: 0,
        message: 'User registered',
        data: null,
      },
    },
  })
  async register(
    @Body() body: { user_name: string; user_password: string },
  ) {
    try {
      const result = await this.authService.register(
        body.user_name,
        body.user_password,
      );
      return ResponseDto.success(null, result.message);
    } catch (err) {
      if (err instanceof Error) {
        return ResponseDto.error(err.message);
        }
        return ResponseDto.error('Unknown error');
    }
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Đăng nhập' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        user_name: { type: 'string', example: 'admin' },
        user_password: { type: 'string', example: '123456' },
      },
    },
  })
  @ApiResponse({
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
  })
  async login(
    @Body() body: { user_name: string; user_password: string },
  ) {
    try {
      const token = await this.authService.login(
        body.user_name,
        body.user_password,
      );
      return ResponseDto.success(token, 'Login successful');
    } catch (err) {
       if (err instanceof Error) {
        return ResponseDto.error(err.message);
        }
        return ResponseDto.error('Unknown error');
    }
  }
}
