import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { AUTH_PATTERN, RegisterUserDto } from '@app/common';

@Injectable()
export class NetworkingService {
  constructor(
    @Inject('AUTH_MS') private readonly authClient: ClientProxy,
  ) {}

  registerUser(dto: RegisterUserDto) {
    return this.authClient.send(AUTH_PATTERN.REGISTER, dto);
  }

  findAllUsers() {
    return this.authClient.send(AUTH_PATTERN.FIND_ALL, {});
  }
}
