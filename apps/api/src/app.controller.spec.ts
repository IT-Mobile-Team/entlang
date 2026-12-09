import { Test, type TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaService } from './prisma/prisma.service.js';

describe('AppController', () => {
  let appController: AppController;
  const queryRaw = vi.fn<PrismaService['$queryRaw']>();

  beforeEach(async () => {
    queryRaw.mockReset();
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        { provide: PrismaService, useValue: { $queryRaw: queryRaw } },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });
  });

  describe('health', () => {
    it('reports that the API is running without querying the database', () => {
      expect(appController.health()).toEqual({ ok: true });
      expect(queryRaw).not.toHaveBeenCalled();
    });
  });

  describe('db-health', () => {
    it('returns the database timestamp when the query succeeds', async () => {
      const now = new Date('2026-12-09T12:00:00.000Z');
      queryRaw.mockResolvedValue([{ now }]);

      await expect(appController.dbHealth()).resolves.toEqual({
        ok: true,
        now,
      });
      expect(queryRaw).toHaveBeenCalledOnce();
    });

    it('returns a generic 503 when the query fails', async () => {
      queryRaw.mockRejectedValue(new Error('Connection failed'));

      await expect(appController.dbHealth()).rejects.toMatchObject({
        status: 503,
        response: { status: 'error', database: 'down' },
      });
    });
  });
});
