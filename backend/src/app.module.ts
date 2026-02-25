import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { StrategyController } from './strategy/strategy.controller';
import { StrategyService } from './strategy/strategy.service';

@Module({
  imports: [HttpModule],
  controllers: [StrategyController],
  providers: [StrategyService],
})
export class AppModule {}
