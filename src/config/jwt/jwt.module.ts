import { Global, Module } from "@nestjs/common";
import { JwtModule as NestJwtModule } from '@nestjs/jwt';
import { JwtServicee } from "./jwt.service.js";
@Global()
@Module({
  imports: [NestJwtModule.register({
    secret: '<AAMMUTI>',
    signOptions: { expiresIn: '10m' }
  })],
  providers: [JwtServicee],
  exports: [JwtServicee]
})

export class JwtModule { }
