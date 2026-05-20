import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // フロントエンドからのAPIリクエストを受け付けるためにCORSを有効化
  app.enableCors({
    origin: '*', // 演習用のため、すべてのアクセス元を許可
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Accept',
  });

  // ポート番号3000番でバックエンドサーバーを起動
  await app.listen(3000);
  console.log('▼ バックエンドサーバーがポート3000で起動しました！');
  console.log('APIのベースURL: http://localhost:3000/api/scouts');
}
bootstrap();