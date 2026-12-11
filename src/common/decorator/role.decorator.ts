import { SetMetadata } from "@nestjs/common"
import { UserRole } from "../../config/types/userRole.type.js"

const PERMISSION_KEY = 'roles'
export const UserRoles = (...roles: UserRole[]) => SetMetadata(PERMISSION_KEY, roles)
