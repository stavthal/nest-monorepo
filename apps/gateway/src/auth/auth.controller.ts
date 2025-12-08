import { ConflictException, Controller, Get, Post, Body, InternalServerErrorException } from '@nestjs/common';
import { NetworkingService } from '../networking/networking.service';
import { RegisterUserDto } from '@app/common';

@Controller('auth')
export class AuthController {
  constructor(private readonly networking: NetworkingService) {}

  @Post('register')
  async register(@Body() dto: RegisterUserDto) {
    try {
      return await this.networking.registerUser(dto).toPromise();
    } catch (error) {
      if (error.message === 'Email already registered') {
        throw new ConflictException(error.message);
      }
      throw new InternalServerErrorException('Internal microservice error');
    }
  }

  @Get('users')
  async findAll() {
    try {
      return await this.networking.findAllUsers().toPromise();
    } catch {
      throw new InternalServerErrorException('Microservice unavailable');
    }
  }
}
