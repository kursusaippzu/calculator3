/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UnitCategory = 'luas' | 'panjang' | 'berat' | 'isipadu';

export interface TraditionalUnit {
  id: string;
  name: string;
  subText?: string;
  factorToStandard: number; // Factor to convert to a base unit in SI system
  description: string;
  origins?: string;
}

export interface UnitCategoryData {
  category: UnitCategory;
  title: string;
  iconName: string;
  baseUnitSI: string; // e.g. 'm2', 'm', 'kg', 'l'
  baseUnitSILabel: string; // e.g., "Meter Persegi (m²)", "Meter (m)", "Kilogram (kg)", "Liter (L)"
  units: TraditionalUnit[];
}

export interface CurrencyData {
  code: string;
  name: string;
  symbol: string;
  country: string;
}

export interface CalculationHistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: Date;
}
