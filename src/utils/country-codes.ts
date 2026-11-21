const ALPHA3_TO_ALPHA2: Record<string, string> = {
  GTM: 'GT',
  SLV: 'SV',
  HND: 'HN',
  NIC: 'NI',
  CRI: 'CR',
  PAN: 'PA',
  MEX: 'MX',
  BLZ: 'BZ',
  USA: 'US',
  CAN: 'CA',
  COL: 'CO',
  BRA: 'BR',
  ARG: 'AR',
  CHL: 'CL',
  PER: 'PE',
  ESP: 'ES',
  FRA: 'FR',
  DEU: 'DE',
  ITA: 'IT',
  GBR: 'GB',
  JPN: 'JP',
  KOR: 'KR',
  CHN: 'CN',
  AUS: 'AU',
};

export function resolveCountryRouteCode(borderCode: string): string {
  const cleanCode = borderCode.trim().toUpperCase();
  if (cleanCode.length === 2) {
    return cleanCode;
  }
  return ALPHA3_TO_ALPHA2[cleanCode] ?? cleanCode;
}