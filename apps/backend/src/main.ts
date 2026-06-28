import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AuthService } from './auth/auth.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors({
    origin: '*', // Allow all origins for local dev portal
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  const authService = app.get(AuthService);
  try {
    await authService.seedDemoUsers();
    console.log('VTOP ERP database seeded with baseline user profiles.');
  } catch (err) {
    console.warn('Warning: Database seed skipped during startup:', (err as any).message);
  }

  const port = process.env.PORT || 5000;
  await app.listen(port);
  console.log(`VTOP NestJS ERP Backend running on: http://localhost:${port}`);
}
bootstrap();
