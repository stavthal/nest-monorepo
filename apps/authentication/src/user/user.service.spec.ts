import { Test } from '@nestjs/testing';
import { UserService } from './user.service';
import { UserRepository } from './user.repository';
import { RpcException } from '@nestjs/microservices';

describe('UserService', () => {
  let service: UserService;
  let repo: jest.Mocked<UserRepository>;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: UserRepository,
          useValue: {
            findByEmail: jest.fn(),
            createUser: jest.fn(),
            findAll: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(UserService);
    repo = module.get(UserRepository) as any;
  });

  it('throws on duplicate email', async () => {
    repo.findByEmail.mockResolvedValue({ id: '1' } as any);

    await expect(
      service.register({ email: 'test@example.com', password: '1234', name: 'John' } as any)
    ).rejects.toBeInstanceOf(RpcException);
  });

  it('creates user on new email', async () => {
    repo.findByEmail.mockResolvedValue(null);
    repo.createUser.mockResolvedValue({ _id: 'abc', email: 'test@example.com', name: 'John' } as any);

    const result = await service.register({
      email: 'test@example.com',
      password: '1234',
      name: 'John',
    } as any);

    expect(result.email).toBe('test@example.com');
  });
});
