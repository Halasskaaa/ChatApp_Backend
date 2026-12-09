import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

@Injectable()
export class AppService {

  constructor(private readonly db: PrismaService) {}

  sendMessageToChannel(senderId: number, channelId: number, content: string) {
    return this.db.message.create({
      data: {
        senderId,
        channelId,
        content
      }
    })
  }

  likeMessage(messageId: number, userId: number) {
    
  }

  getHello(): string {
    return 'Hello World!';
  }
}
