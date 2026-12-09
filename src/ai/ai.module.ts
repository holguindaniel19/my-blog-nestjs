import { Module } from '@nestjs/common';
import { OpenaiService } from './services/openai.service.js';

@Module({
  providers: [OpenaiService]
})
export class AiModule {}
