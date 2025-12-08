import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { UserRepository } from './user.repository';
import { RegisterUserDto } from '@app/common';
import { UserMapper } from './user.mapper';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
  constructor(private repo: UserRepository) {}

  async register(dto: RegisterUserDto) {
    const exists = await this.repo.findByEmail(dto.email);

    if (exists) {
      throw new RpcException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    // In a real world case, we'd hash the password
    const createdUser = await this.repo.createUser({ ...dto, password: hashedPassword });

    return UserMapper.toRto(createdUser);
  }

  async validateCredentials(email: string, password: string) {
    const user = await this.repo.findByEmail(email);
    if (!user) {
      throw new RpcException('Invalid credentials');
    }

    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid) {
      throw new RpcException('Invalid credentials');
    }

    return UserMapper.toRto(user);
  }

  async findAll() {
    const users = await this.repo.findAll();

    // delete password fields before returning
     return users.map((u: any) => ({
      id: u._id.toString(),
      email: u.email,
      name: u.name,
      createdAt: u.createdAt,
    }));
  }
}
