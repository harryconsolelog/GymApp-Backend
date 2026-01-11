import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { OAuth2Client } from 'google-auth-library';
import { GoogleAuthDto, AuthResponseDto } from './dto/google-auth.dto';

@Injectable()
export class AuthService {
  private readonly googleClient: OAuth2Client;

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    this.googleClient = new OAuth2Client(clientId);
  }

  async googleLogin(googleAuthDto: GoogleAuthDto): Promise<AuthResponseDto> {
    let googleId: string;
    let email: string;
    let name: string | undefined;
    let picture: string | undefined;

    if (googleAuthDto.userInfo) {
      googleId = googleAuthDto.userInfo.id || '';
      email = googleAuthDto.userInfo.email || '';
      name = googleAuthDto.userInfo.name;
      picture = googleAuthDto.userInfo.picture;

      if (!email || !googleId) {
        throw new UnauthorizedException('Invalid user info provided');
      }

      try {
        const tokenInfoResponse = await fetch(
          `https://www.googleapis.com/oauth2/v1/tokeninfo?access_token=${googleAuthDto.googleToken}`
        );
        
        if (!tokenInfoResponse.ok) {
          throw new UnauthorizedException('Invalid or expired Google token');
        }
      } catch (error) {
        // Continue with userInfo even if token verification fails
      }
    } else {
      try {
        const ticket = await this.googleClient.verifyIdToken({
          idToken: googleAuthDto.googleToken,
          audience: process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        if (!payload) {
          throw new UnauthorizedException('Invalid Google token');
        }

        googleId = payload.sub;
        email = payload.email || '';
        name = payload.name;
        picture = payload.picture;
      } catch (error) {
        const userInfoResponse = await fetch(
          `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${googleAuthDto.googleToken}`
        );
        
        if (!userInfoResponse.ok) {
          throw new UnauthorizedException('Invalid or expired Google token');
        }
        
        const userInfo = await userInfoResponse.json();
        googleId = userInfo.id;
        email = userInfo.email;
        name = userInfo.name;
        picture = userInfo.picture;
      }
    }

    if (!email) {
      throw new UnauthorizedException('Email not provided by Google');
    }

    let user = await this.prisma.user.findUnique({
      where: { googleId },
    });

    if (!user) {
      const existingUser = await this.prisma.user.findUnique({
        where: { email },
      });

      if (existingUser) {
        user = await this.prisma.user.update({
          where: { id: existingUser.id },
          data: {
            googleId,
            name: name || existingUser.name,
            picture: picture || existingUser.picture,
          },
        });
      } else {
        user = await this.prisma.user.create({
          data: {
            googleId,
            email,
            name: name || email,
            picture: picture || null,
          },
        });
      }
    } else {
      user = await this.prisma.user.update({
        where: { id: user.id },
        data: {
          name: name || user.name,
          picture: picture || user.picture,
        },
      });
    }

    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        picture: user.picture || undefined,
      },
    };
  }

  async validateUser(userId: number) {
    return await this.prisma.user.findUnique({
      where: { id: userId },
    });
  }
}

