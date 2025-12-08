import { UserRto } from '@app/common';

export class UserMapper {
  static toRto(user: any): UserRto {
    return {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
