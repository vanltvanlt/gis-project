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
      if (result.result !== 0) {
        return ResponseDto.error(result.message, result.result);
      }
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
        browser_id: { type: 'string', example: 'browser-123' },
      },
    },
  })
  async login(
    @Body() body: { user_name: string; user_password: string, browser_id: string },
  ) {
    try {
        console.log('Login request:', body);
      const token = await this.authService.login(
        body.user_name,
        body.user_password,
        body.browser_id,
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
