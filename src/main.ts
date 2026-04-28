import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module'; //nos permite crear la appa

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new ValidationsPipe({whiteList : true}))
  await app.listen(process.env.PORT ?? 3000); // esta linea crea el puerto 
}
bootstrap();
