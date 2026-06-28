import { Module, Global } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { AiModule } from './ai/ai.module';
import { PrismaService } from './prisma.service';

@Global()
@Module({
  imports: [AuthModule, AiModule],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class AppModule {}
