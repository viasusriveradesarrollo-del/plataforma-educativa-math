import { Test, TestingModule } from '@nestjs/testing';
import { AiTutorService } from './ai-tutor.service';

describe('AiTutorService', () => {
  let service: AiTutorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AiTutorService],
    }).compile();

    service = module.get<AiTutorService>(AiTutorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
