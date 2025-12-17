import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from './public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('login')
  login(
    @Body('email') email: string,
    @Body('password') password: string,
  ) {
    return this.authService.login(email, password);
  }

  @Public()
  @Post('register')
  register(
    @Body('email') email: string,
    @Body('password') password: string,
    @Body('role') role: 'USER' | 'ADMIN',
  ) {
    return this.authService.register(email, password, role);
  }
}
