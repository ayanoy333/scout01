import { Module } from '@nestjs/common';
import { AiModule } from './ai/ai.module'; // パスが正しいことを再確定
import { ScoutModule } from './scout/scout.module';

@Module({
  imports: [ScoutModule, AiModule],
})
export class AppModule {}