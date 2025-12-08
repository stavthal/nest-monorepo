import { Injectable, ConflictException } from '@nestjs/common';
import { UserRepository } from './user.repository';
import { RegisterUserDto } from '@app/common';

@Injectable()
export class UserService {
  constructor(private repo: UserRepository) {}

  async register(dto: RegisterUserDto) {
    const exists = await this.repo.findByEmail(dto.email);

    if (exists) {
      throw new ConflictException('Email already registered');
    }

    // In a real world case, we'd hash the password
    return this.repo.createUser(dto);
  }

  async findAll() {
    return this.repo.findAll();
  }
}
