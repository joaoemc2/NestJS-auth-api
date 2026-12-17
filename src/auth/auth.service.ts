import { Injectable } from '@nestjs/common';
import type { SigninDTO, SignupDTO } from './dtos/auth.js';

@Injectable()
export class AuthService {
  async signup(data: SignupDTO) {
    return 'signup';
  }

  async signin(data: SigninDTO) {
    return 'signin';
  }
}
