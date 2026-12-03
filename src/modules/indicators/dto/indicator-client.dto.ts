export type IndicatorCategory =
  | 'Divisas'
  | 'Índices Tributarios y Precios'
  | 'Commodities y Cripto'
  | 'Actividad y Tasas';

export interface IndicatorClientDto {
  code: string;
  name: string;
  unit: string;
  rawValue: number;
  formattedValue: string;
  category: IndicatorCategory;
  formattedDate: string;
  isFallback: boolean;
}