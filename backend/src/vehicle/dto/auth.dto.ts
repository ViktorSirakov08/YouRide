import { Equals, IsEmail, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @IsEmail() email!: string;
  @IsString() @MinLength(8) @MaxLength(72) password!: string;
  @Equals(true) consent!: boolean;
}

export class LoginDto {
  @IsEmail() email!: string;
  @IsString() password!: string;
}

export class SocialLoginDto {
  @IsString() idToken!: string;
  @IsOptional() @Equals(true) consent?: boolean; // задължително при първи вход
}

export class UpdateProfileDto {
  @IsOptional() @IsString() @MaxLength(100) name?: string;
  @IsOptional() @IsString() @MaxLength(20) phone?: string;
}