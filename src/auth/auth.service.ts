import { Injectable,UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import bcrypt from "bcrypt";
import { JwtService } from '@nestjs/jwt';   
import { LoginDto } from './dto/login.dto';


@Injectable()
export class AuthService {

    constructor(
        private readonly userService:UserService,
        private readonly jwtService: JwtService 
    ){}
    async registerUser(registerUser:RegisterUserDto){
        const saltRounds= 10;
        const hash = await bcrypt.hash(registerUser.password, saltRounds);
        const userData = {
            ...registerUser,
            password:hash
        }
        
        const user = await this.userService.registerUser(userData)
        const payload = {sub: user.id, role:user.role}
        const accessToken = await this.jwtService.signAsync(payload);
        
        /*
        1. Check email not exists
        2. Hash  password
        3. Store user in db
        4. Generate Tokens
        5. send token in response
        */

        return  {access_Token:accessToken} ;
    }
    async loginUser(loginDto: LoginDto) {
    const user = await this.userService.findByEmail(loginDto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const passwordMatches = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload = {
      sub: user.id,
      role:user.role
    };

    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
    }
}

}
