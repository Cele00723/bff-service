import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { MindicadorApiResponseDto } from './dto/indicator-api.dto';
import { IndicatorClientDto } from './dto/indicator-client.dto';
import { IndicatorMapper } from './mapper/indicator.mapper';

@Injectable()
export class IndicatorsService {
  private readonly logger = new Logger(IndicatorsService.name);
  private readonly externalApiUrl = 'https://mindicador.cl/api';

  constructor(private readonly httpService: HttpService) {}

  async getAllIndicators(): Promise<IndicatorClientDto[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<MindicadorApiResponseDto>(this.externalApiUrl, {
          timeout: 2500,
          family: 4,
          headers: {
            'User-Agent': 'Mozilla/5.0 (NestJS-BFF)',
            Accept: 'application/json',
          },
        }),
      );

      const mapped = IndicatorMapper.toClientList(response.data);
      return mapped.length > 0 ? mapped : IndicatorMapper.getFallbackList();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Error desconocido';
      this.logger.warn(
        `Fallo al consultar mindicador.cl (${message}). Entregando datos de fallback.`,
      );
      return IndicatorMapper.getFallbackList();
    }
  }
}