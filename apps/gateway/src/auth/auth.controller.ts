import { ConflictException, Controller, Get, Post, Body, InternalServerErrorException, UseGuards } from '@nestjs/common';
import { NetworkingService } from '../networking/networking.service';
import { RegisterUserDto, UserRto } from '@app/common';
import { ApiBearerAuth, ApiConflictResponse, ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly networking: NetworkingService) {}

  @Post('register')
  @ApiCreatedResponse({ type: UserRto })
  @ApiConflictResponse({ description: 'Email already registered' })
  async register(@Body() dto: RegisterUserDto): Promise<UserRto> {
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
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOkResponse({ type: UserRto, isArray: true })
  async findAll() {
    try {
      return await this.networking.findAllUsers().toPromise();
    } catch {
      throw new InternalServerErrorException('Microservice unavailable');
    }
  }
}
