import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

/** Makes the shared Prisma client injectable throughout the API. */
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
