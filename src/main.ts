// src/main.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks(); // run onModuleDestroy on SIGTERM/SIGINT
  const port = Number(process.env.PORT ?? 3000);
  await app.listen(port);
}
bootstrap();
