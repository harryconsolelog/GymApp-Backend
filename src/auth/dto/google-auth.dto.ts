import { IsString, IsNotEmpty, IsOptional, IsObject } from 'class-validator';

export class GoogleAuthDto {
  @IsString()
  @IsNotEmpty()
  googleToken: string;

  @IsOptional()
  @IsObject()
  userInfo?: {
    id?: string;
    email?: string;
    name?: string;
    picture?: string;
  };
}

export class AuthResponseDto {
  token: string;
  user: {
    id: number;
    email: string;
    name: string;
    picture?: string;
  };
}

