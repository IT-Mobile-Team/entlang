import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { ApiOkResponse, ApiServiceUnavailableResponse } from '@nestjs/swagger';
import { AppService } from './app.service.js';
import { PrismaService } from './prisma/prisma.service.js';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  @ApiOkResponse({
    description: 'The API is running.',
    schema: { example: { ok: true } },
  })
  health() {
    return { ok: true };
  }

  @Get('db-health')
  @ApiOkResponse({
    description: 'PostgreSQL responded to the health check.',
    schema: { example: { ok: true, now: '2026-12-09T12:00:00.000Z' } },
  })
  @ApiServiceUnavailableResponse({
    description: 'PostgreSQL is unavailable.',
    schema: { example: { status: 'error', database: 'down' } },
  })
  async dbHealth() {
    try {
      const result = await this.prisma.$queryRaw<
        { now: Date }[]
      >`SELECT NOW() as now;`;
      return { ok: true, now: result[0]?.now };
    } catch {
      throw new ServiceUnavailableException({
        status: 'error',
        database: 'down',
      });
    }
  }
}
