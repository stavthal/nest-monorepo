import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { AUTH_PATTERN, RegisterUserDto } from '@app/common';
import { UserService } from './user.service';

@Controller()
export class UserController {
  constructor(private readonly service: UserService) {}

  @MessagePattern(AUTH_PATTERN.REGISTER)
  registerUser(dto: RegisterUserDto) {
    return this.service.register(dto);
  }

  @MessagePattern(AUTH_PATTERN.LOGIN)
  loginUser(data: { email: string; password: string }) {
    return this.service.validateCredentials(data.email, data.password);
  }

  @MessagePattern(AUTH_PATTERN.FIND_ALL)
  findAllUsers() {
    return this.service.findAll();
  }
}
