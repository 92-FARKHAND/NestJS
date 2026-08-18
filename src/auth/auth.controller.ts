import { Body, Controller, Post, Get, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import {LoginDto} from "./dto/login.dto"
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';

// /auth is general prefix for all the routes written in this controller 
// route  /auth/register

@Controller('auth')
export class AuthController {

    // authService: AuthService;
    // constructor(authService: AuthService){
    //     this.authService=authService;
    // }

    //by using ts parameter property
    constructor(
        private readonly authService: AuthService,
        private readonly userService: UserService
    ){
        this.authService=authService;
    }

    @Post('register')
    async register(@Body() registerUserDto:RegisterUserDto){     //DTO is Data Transfer Object
        const accessToken = await this.authService.registerUser(registerUserDto);
        return accessToken;
    }

    @Post('login')
    async login(@Body() loginDto:LoginDto ) {
        const accessToken = await this.authService.loginUser(loginDto);
        return accessToken;
    }

    @UseGuards(AuthGuard)
    @Get('profile')
    async profile(@Request() req){
      const userId = req.user.sub;

      const user = await this.userService.getUserById(userId);
      return user;
    }
}
