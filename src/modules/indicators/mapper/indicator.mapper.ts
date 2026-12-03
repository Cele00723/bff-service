import {
  IndicatorItemApiDto,
  MindicadorApiResponseDto,
} from '../dto/indicator-api.dto';
import {
  IndicatorCategory,
  IndicatorClientDto,
} from '../dto/indicator-client.dto';

const INDICATOR_KEYS: (keyof Omit<
  MindicadorApiResponseDto,
  'version' | 'autor' | 'fecha'
>)[] = [
  'uf',
  'dolar',
  'euro',
  'utm',
  'ipc',
  'libra_cobre',
  'tpm',
  'imacec',
  'tasa_desempleo',
  'ivp',
  'dolar_intercambio',
  'bitcoin',
];

const CATEGORY_MAP: Record<string, IndicatorCategory> = {
  dolar: 'Divisas',
  dolar_intercambio: 'Divisas',
  euro: 'Divisas',
  uf: 'Índices Tributarios y Precios',
  utm: 'Índices Tributarios y Precios',
  ivp: 'Índices Tributarios y Precios',
  ipc: 'Índices Tributarios y Precios',
  libra_cobre: 'Commodities y Cripto',
  bitcoin: 'Commodities y Cripto',
  tpm: 'Actividad y Tasas',
  imacec: 'Actividad y Tasas',
  tasa_desempleo: 'Actividad y Tasas',
};

export class IndicatorMapper {
  static toClientList(apiData: MindicadorApiResponseDto): IndicatorClientDto[] {
    const result: IndicatorClientDto[] = [];

    for (const key of INDICATOR_KEYS) {
      const item = apiData[key];
      if (item && typeof item.valor === 'number') {
        result.push(this.toClientItem(item, false));
      }
    }

    return result;
  }

  private static toClientItem(
    item: IndicatorItemApiDto,
    isFallback: boolean,
  ): IndicatorClientDto {
    return {
      code: item.codigo.toUpperCase(),
      name: item.nombre,
      unit: item.unidad_medida,
      rawValue: item.valor,
      formattedValue: this.formatValue(item.valor, item.unidad_medida),
      category: CATEGORY_MAP[item.codigo] ?? 'Actividad y Tasas',
      formattedDate: this.formatDate(item.fecha),
      isFallback,
    };
  }

  private static formatValue(value: number, unit: string): string {
    const normalizedUnit = unit.toLowerCase();

    if (normalizedUnit === 'pesos') {
      return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    }

    if (normalizedUnit === 'dólar') {
      return `US$ ${new Intl.NumberFormat('es-CL', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value)}`;
    }

    if (normalizedUnit === 'porcentaje') {
      return `${new Intl.NumberFormat('es-CL', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 2,
      }).format(value)} %`;
    }

    return value.toString();
  }

  private static formatDate(isoDate: string): string {
    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) {
      return 'Fecha no disponible';
    }
    return new Intl.DateTimeFormat('es-CL', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(parsed);
  }

  static getFallbackList(): IndicatorClientDto[] {
    const today = new Date().toISOString();
    const fallbackRaw: IndicatorItemApiDto[] = [
      {
        codigo: 'uf',
        nombre: 'Unidad de fomento (UF)',
        unidad_medida: 'Pesos',
        fecha: today,
        valor: 38450.25,
      },
      {
        codigo: 'dolar',
        nombre: 'Dólar observado',
        unidad_medida: 'Pesos',
        fecha: today,
        valor: 975.5,
      },
      {
        codigo: 'euro',
        nombre: 'Euro',
        unidad_medida: 'Pesos',
        fecha: today,
        valor: 1030.8,
      },
      {
        codigo: 'utm',
        nombre: 'Unidad Tributaria Mensual (UTM)',
        unidad_medida: 'Pesos',
        fecha: today,
        valor: 67294,
      },
      {
        codigo: 'ipc',
        nombre: 'Índice de Precios al Consumidor (IPC)',
        unidad_medida: 'Porcentaje',
        fecha: today,
        valor: 0.4,
      },
      {
        codigo: 'libra_cobre',
        nombre: 'Libra de Cobre',
        unidad_medida: 'Dólar',
        fecha: today,
        valor: 4.18,
      },
    ];

    return fallbackRaw.map((item) => this.toClientItem(item, true));
  }
}