import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { JwtPayload } from '../types/jwt.type.js';

@Injectable()
export class JwtServicee {
  constructor(private readonly jwt: NestJwtService) { }

  //Token yaratadi
  generateToken(data: JwtPayload): string {
    return this.jwt.sign(data)
  }

  //Token tekshiradi va malumot qaytaradi !
  verifyToken(token: string): JwtPayload {
    try {
      return this.jwt.verify(token)
    } catch (error) {
      throw new UnauthorizedException("Token noto'g'ri yoki muddati o'tgan!")
    }
  }
}
