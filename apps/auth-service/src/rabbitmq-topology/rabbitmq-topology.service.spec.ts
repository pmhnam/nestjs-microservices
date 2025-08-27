import { Test, TestingModule } from '@nestjs/testing';
import { RabbitMQTopologyService } from './rabbitmq-topology.service';

describe('RabbitMQTopologyService', () => {
  let service: RabbitMQTopologyService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RabbitMQTopologyService],
    }).compile();

    service = module.get<RabbitMQTopologyService>(RabbitMQTopologyService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
