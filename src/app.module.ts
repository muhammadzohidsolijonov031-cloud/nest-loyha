import { Module } from '@nestjs/common';
import { UserModule } from './module/user/user.module.js';
import { AuthModule } from './module/auth/auth.module.js';



@Module({
  imports: [UserModule, AuthModule]
})
export class AppModule { }
