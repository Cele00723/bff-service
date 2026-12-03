export interface IndicatorItemApiDto {
  codigo: string;
  nombre: string;
  unidad_medida: string;
  fecha: string;
  valor: number;
}

export interface MindicadorApiResponseDto {
  version: string;
  autor: string;
  fecha: string;
  uf?: IndicatorItemApiDto;
  ivp?: IndicatorItemApiDto;
  dolar?: IndicatorItemApiDto;
  dolar_intercambio?: IndicatorItemApiDto;
  euro?: IndicatorItemApiDto;
  ipc?: IndicatorItemApiDto;
  utm?: IndicatorItemApiDto;
  imacec?: IndicatorItemApiDto;
  tpm?: IndicatorItemApiDto;
  libra_cobre?: IndicatorItemApiDto;
  tasa_desempleo?: IndicatorItemApiDto;
  bitcoin?: IndicatorItemApiDto;
}