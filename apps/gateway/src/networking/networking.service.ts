import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { JwtService } from '@nestjs/jwt';
import { firstValueFrom } from 'rxjs';
import { AUTH_PATTERN, RegisterUserDto } from '@app/common';

@Injectable()
export class NetworkingService {
  constructor(
    @Inject('AUTH_MS') private readonly authClient: ClientProxy,
    private readonly jwtService: JwtService,
  ) {}

  registerUser(dto: RegisterUserDto) {
    return this.authClient.send(AUTH_PATTERN.REGISTER, dto);
  }

  loginUser(email: string, password: string) {
    return this.authClient.send(AUTH_PATTERN.LOGIN, { email, password });
  }

  async loginUserWithToken(email: string, password: string) {
    const user = await firstValueFrom(this.authClient.send(AUTH_PATTERN.LOGIN, { email, password }));

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
    });

    return { accessToken, user };
  }

  findAllUsers() {
    return this.authClient.send(AUTH_PATTERN.FIND_ALL, {});
  }
}
