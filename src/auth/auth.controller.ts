import { Controller, Post, Body, HttpCode, HttpStatus, Logger } from '@nestjs/common';
import { AuthService } from './auth.service';
import { GoogleAuthDto, AuthResponseDto } from './dto/google-auth.dto';

@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(private readonly authService: AuthService) {}

  @Post('google')
  @HttpCode(HttpStatus.OK)
  async googleLogin(@Body() googleAuthDto: GoogleAuthDto): Promise<AuthResponseDto> {
    this.logger.log('POST /api/auth/google');
    return await this.authService.googleLogin(googleAuthDto);
  }
}

