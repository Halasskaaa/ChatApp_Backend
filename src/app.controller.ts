import { Body, Controller, Get, Param, Post, Render } from '@nestjs/common';
import { AppService } from './app.service.js';
import { SendMessageDto } from './dtos/sendmessage.dto.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  getHello() {
    return {
      title: 'My First NestJS App'
    }
  }

  @Post('/channels/:id/send')
  sendMessageToChannel(
    @Param('id') channelId: string, 
    @Body() body: SendMessageDto) {
      return this.appService.sendMessageToChannel(body.senderId, Number(channelId), body.content);
  }
}
