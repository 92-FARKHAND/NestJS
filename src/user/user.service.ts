import { ConflictException, Injectable } from '@nestjs/common';
import { RegisterUserDto } from 'src/auth/dto/registerUser.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';

@Injectable()
export class UserService {
    constructor(private readonly prisma:PrismaService){}
    async registerUser(registerUser:RegisterUserDto){
       try{ 
        const user = await this.prisma.user.create({
            data:{
                fname:registerUser.fname,
                lname:registerUser.lname,
                email:registerUser.email,
                password:registerUser.password
            }
        });
        return user;
    }catch(err:unknown){
        const e = err as {code?:string}

        const DUPLICATE_KEY_CODE = "P2002"
       if (
         err instanceof PrismaClientKnownRequestError &&
         e.code === DUPLICATE_KEY_CODE
       ) {
         throw new ConflictException('Email is already taken');
       }         
       throw err;
    }
    }

async findByEmail(email: string) {
  return await this.prisma.user.findUnique({
    where: {
      email,
    },
  });
}

async getUserById(id:string){
    //if we want user like this than await is used bcz its not an actual object however if we directly return the prisma query so it by default returns promise
    //   const user= await this.prisma.user.findUnique({where: {id}})
  return this.prisma.user.findUnique({
    where: {
      id,
    },
    select:{
     id: true,
    email: true,
    fname: true,
    lname: true,
    role:true
    }
  })}

}
