import { Body, Controller, Post } from '@nestjs/common';
import type { SigninDTO, SignupDTO } from './dtos/auth.js';
import { AuthService } from './auth.service.js';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  async signup(@Body() body: SignupDTO) {
    await this.authService.signup(body);
    return body;
  }

  @Post('signin')
  async signin(@Body() body: SigninDTO) {
    await this.authService.signin(body);
    return body;
  }
}
