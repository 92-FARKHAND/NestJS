import { Module } from '@nestjs/common';
import { UserService } from './user.service';

@Module({
  providers: [UserService],
  exports:[UserService]  // to make sure the availability of userService in other module 
})
export class UserModule {}
