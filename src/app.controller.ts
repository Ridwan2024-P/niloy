import { Controller, Get, Post, UsePipes,Body } from '@nestjs/common';
import { AppService } from './app.service';
import { CreateUserCategory4Dto } from './create-user-category4.dto';
import { UserCategory4ValidationPipe } from './user-category4-validation.pipe';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  

  @UsePipes(UserCategory4ValidationPipe)
@Post('register')
register(@Body() body: CreateUserCategory4Dto) {
  return { message: 'Validation passed!', data: body };
}

}
