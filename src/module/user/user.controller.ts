import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { UserRoles } from '../../common/decorator/role.decorator.js';
import { AuthGuard } from '../../common/guard/auth.guard.js';
import { RolesGuard } from '../../common/guard/role.guard.js';
import { UserRole } from '../../config/types/userRole.type.js';
import { UserService } from './user.service.js';
;

@Controller('user')
export class UserController {
  constructor(private readonly service: UserService) { }
  // ADMIN
  @ApiOperation({ summary: "Admin" })
  @UserRoles(UserRole.ADMIN)
  @UseGuards(AuthGuard, RolesGuard)
  @Get()
  getAll() {
    return this.service.getAllUsers()
  }

  // USER | ADMIN
  @ApiOperation({ summary: "Admin | User" })
  @UseGuards(AuthGuard, RolesGuard)
  @UserRoles(UserRole.ADMIN, UserRole.USER)
  @Get('me')
  getMe() {
    return this.service.getAllUsers()
  }
}
