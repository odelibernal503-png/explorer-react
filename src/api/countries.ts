import { countriesDemo } from "../data/countries-demo";
import type { Country } from "../types/country";
import type { CountryDetail } from "../types/country-detail";

export async function fetchCountries(): Promise<Country[]> {
  return countriesDemo;
}

export async function fetchCountryByCode(code: string): Promise<CountryDetail> {
  const normalizedCode: string = code.trim().toUpperCase();

  const found = countriesDemo.find(
    (item): boolean =>
      item.codes?.alpha_2?.toUpperCase() === normalizedCode ||
      item.names.common.toUpperCase() === normalizedCode,
  );

  if (!found) {
    throw new Error(
      `No se encontró el país solicitado con el código "${code}".`,
    );
  }

  return found as CountryDetail;
}