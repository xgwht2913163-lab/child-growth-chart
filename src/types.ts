/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ChildProfile {
  id: string;
  name: string;
  gender: "boy" | "girl";
  birthDate: string; // YYYY-MM-DD
  notes?: string;
}

export interface Measurement {
  id: string;
  childId: string;
  date: string; // YYYY-MM-DD
  height: number; // in cm
  weight: number; // in kg
  bmi: number; // weight_kg / (height_m^2)
  ageInMonths: number; // calculated fraction of months at date of measurement
  notes?: string;
}

export interface GrowthVelocityRecord {
  intervalDays: number;
  heightVeloctyCmPerYear: number;
  weightVelocityKgPerYear: number;
  heightVelocityText: string;
  weightVelocityText: string;
}
