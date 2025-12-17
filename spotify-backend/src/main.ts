import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS PERMISIVO PARA DESARROLLO
  app.enableCors({
    origin: true,
  });

  await app.listen(3000);
}
bootstrap();
