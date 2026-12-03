import { Controller, Get } from '@nestjs/common';
import { IndicatorsService } from './indicators.service';
import { IndicatorClientDto } from './dto/indicator-client.dto';

@Controller('api/indicators')
export class IndicatorsController {
  constructor(private readonly indicatorsService: IndicatorsService) {}

  @Get()
  async findAll(): Promise<IndicatorClientDto[]> {
    return this.indicatorsService.getAllIndicators();
  }
}