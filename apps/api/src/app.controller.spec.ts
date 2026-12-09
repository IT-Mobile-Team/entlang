import { Test, type TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaService } from './prisma/prisma.service.js';

describe('AppController', () => {
  let appController: AppController;
  const checkConnection = vi.fn<PrismaService['checkConnection']>();

  beforeEach(async () => {
    checkConnection.mockReset();
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        { provide: PrismaService, useValue: { checkConnection } },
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
    it('reports the database as up when the query succeeds', async () => {
      checkConnection.mockResolvedValue(undefined);

      await expect(appController.getHealth()).resolves.toEqual({
        status: 'ok',
        database: 'up',
      });
      expect(checkConnection).toHaveBeenCalledOnce();
    });

    it('returns a generic 503 when the query fails', async () => {
      checkConnection.mockRejectedValue(new Error('Connection failed'));

      await expect(appController.getHealth()).rejects.toMatchObject({
        status: 503,
        response: { status: 'error', database: 'down' },
      });
    });
  });
});
