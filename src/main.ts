import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// root file -> entry point of nest application
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // global settings
  // env
  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
