import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class RegisterUserDto{
  
   @IsString({message:"fname must be string"})
     @IsNotEmpty({
    message: 'First name is required',
  })
   fname: string;

  @IsOptional()
  @IsString({message:"lname must be string"})
   lname: string;

  @IsEmail({}, {
    message: 'Please provide a valid email address',
  })
  @IsNotEmpty({
    message: 'Email is required',
  })
   email: string;

  @IsNotEmpty({
    message: 'Password is required',
  })
  @MinLength(6, {
    message: 'Password must be at least 6 characters',
  })
  @IsString({message:"Password must be string"})

   password: string;

}