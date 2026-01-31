import { Body, Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { NestDTO } from './dto/nest.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(@Body() dto: NestDTO): string {
    console.log(dto)
    return this.appService.getHello();
  }
}
