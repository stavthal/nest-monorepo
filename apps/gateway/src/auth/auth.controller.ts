import { ConflictException, Controller, Get, Post, Body, InternalServerErrorException, UseGuards, UnauthorizedException } from '@nestjs/common';
import { NetworkingService } from '../networking/networking.service';
import { RegisterUserDto, UserRto, LoginUserDto } from '@app/common';
import { ApiBearerAuth, ApiConflictResponse, ApiCreatedResponse, ApiOkResponse, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { JwtService } from '@nestjs/jwt';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly networking: NetworkingService, private readonly jwtService: JwtService) {}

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

  @Post('login')
  @ApiOkResponse({ description: 'Login success' })
  @ApiUnauthorizedResponse({ description: 'Invalid credentials' })
  async login(@Body() dto: LoginUserDto) {
    try {
      const user = await this.networking.loginUser(dto.email, dto.password).toPromise();

      const token = await this.jwtService.signAsync({
        sub: user.id,
        email: user.email,
      });

      return { accessToken: token, user };
    } catch (error) {
      const msg = error?.response?.message ?? error?.message;

      if (msg === 'Invalid credentials') {
        throw new UnauthorizedException(msg);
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
