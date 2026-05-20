import { Module } from '@nestjs/common';
import { AiModule } from '../ai/ai.module';
import { ScoutController } from './scout.controller';
import { ScoutService } from './scout.service';

@Module({
  imports: [AiModule], // AI生成サービスを使えるようにインポート
  controllers: [ScoutController],
  providers: [ScoutService],
})
export class ScoutModule {}