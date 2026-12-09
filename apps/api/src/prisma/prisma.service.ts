import {
  Injectable,
  Logger,
  type OnModuleDestroy,
  type OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client.js';

const DATABASE_TIMEOUT_MS = 2_000;

/** Manages the PostgreSQL connection for the Nest application. */
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor(config: ConfigService) {
    const connectionString = config.getOrThrow<string>('DATABASE_URL');
    super({
      adapter: new PrismaPg({
        connectionString,
        connectionTimeoutMillis: DATABASE_TIMEOUT_MS,
        query_timeout: DATABASE_TIMEOUT_MS,
      }),
    });
  }

  async onModuleInit() {
    await this.$connect();
    try {
      // PrismaPg creates its pool lazily, so a query verifies connectivity.
      await this.checkConnection();
    } catch (error) {
      await this.$disconnect();
      throw error;
    }
    this.logger.log('Connected to PostgreSQL');
  }

  /** Runs a lightweight query to verify that PostgreSQL is reachable. */
  async checkConnection(): Promise<void> {
    await this.$queryRaw`SELECT 1`;
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.log('Disconnected from PostgreSQL');
  }
}
