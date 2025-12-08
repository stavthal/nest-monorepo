import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { UserRepository } from './user.repository';
import { RegisterUserDto } from '@app/common';

@Injectable()
export class UserService {
  constructor(private repo: UserRepository) {}

  async register(dto: RegisterUserDto) {
    const exists = await this.repo.findByEmail(dto.email);

    // log the exists check
    console.log(`Checking if email ${dto.email} is already registered: ${exists}`);
    console.log(exists);


    if (exists) {
      throw new RpcException('Email already registered');
    }

    // In a real world case, we'd hash the password
    return this.repo.createUser(dto);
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
