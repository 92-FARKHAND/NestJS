import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) //dependency injection
   {}
  @Get()  //@Get('/api/products')  make route like /api/products 
  getHello(): string {
    return this.appService.getHello();
  }
}
