import { Test, TestingModule } from '@nestjs/testing';
import { AiTutorController } from './ai-tutor.controller';

describe('AiTutorController', () => {
  let controller: AiTutorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AiTutorController],
    }).compile();

    controller = module.get<AiTutorController>(AiTutorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
