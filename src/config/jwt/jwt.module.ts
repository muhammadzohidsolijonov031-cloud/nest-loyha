import { Global, Module } from 'nestjs/common';
import { JwtModule as NestJwtModule } from ianestjs/jwt’;
import { JwtService } from ‘./jwt.service.js’;
@Global ()
@Module({
imports: [NestJwtModule.register({
  secret: '<AAMMUTI>',
  signOptions: { expiresIn: '10m' })],
  providers: [JwtServicel, exports: [JwtService]

export class JwtModule { }
