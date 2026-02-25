import { Controller, Post, Body } from '@nestjs/common';
import { StrategyService } from './strategy.service';

@Controller('api/strategy')
export class StrategyController {
  constructor(private readonly strategyService: StrategyService) {}

  @Post('analyze')
  async analyze(@Body() body: { businessName: string; industry: string; description: string; challenges: string[] }) {
    return this.strategyService.analyzeStrategy(body);
  }
}
