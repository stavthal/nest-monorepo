import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterUserDto {
  @IsEmail()
  @ApiProperty({ example: 'user@example.com' })
  email: string;

  @IsString()
  @MinLength(4)
  @ApiProperty({ minLength: 4, example: 'strongpassword' })
  password: string;

  @IsString()
  @MinLength(2)
  @ApiProperty({ minLength: 2, example: 'John Doe' })
  name: string;
}
