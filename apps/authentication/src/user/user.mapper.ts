import { UserRto } from '@app/common';
import { User } from './user.schema';

export class UserMapper {
  static toRto(user: any): UserRto {
    return {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
    };
  }
}
