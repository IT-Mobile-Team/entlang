import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: (env: Record<string, unknown>) => {
        const value = env.DATABASE_URL;
        const url = typeof value === 'string' ? URL.parse(value) : null;
        if (
          !url?.hostname ||
          (url.protocol !== 'postgresql:' && url.protocol !== 'postgres:')
        ) {
          throw new Error('DATABASE_URL must be a PostgreSQL connection URL.');
        }
        return env;
      },
    }),
    PrismaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
