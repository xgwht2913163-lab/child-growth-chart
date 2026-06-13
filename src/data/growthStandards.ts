/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Percentiles {
  p3: number;
  p15: number;
  p50: number;
  p85: number;
  p97: number;
}

export interface AgeStandard {
  month: number;
  height: Percentiles;
  weight: Percentiles;
  bmi: Percentiles;
}

// Authoritative standard data based on WHO Child Growth Standards (0-5 years) & WHO Growth References (5-18 years).
// Standard percentiles are: P3 (3rd percentile), P15 (15th), P50 (50th - median), P85 (85th), P97 (97th)
export const BOY_STANDARDS: AgeStandard[] = [
  // 0 months (Birth)
  {
    month: 0,
    height: { p3: 46.1, p15: 48.0, p50: 49.9, p85: 51.8, p97: 53.7 },
    weight: { p3: 2.4, p15: 2.9, p50: 3.3, p85: 3.9, p97: 4.4 },
    bmi: { p3: 11.1, p15: 12.2, p50: 13.4, p85: 14.7, p97: 15.8 }
  },
  {
    month: 1,
    height: { p3: 50.8, p15: 52.8, p50: 54.7, p85: 56.7, p97: 58.6 },
    weight: { p3: 3.4, p15: 3.9, p50: 4.5, p85: 5.1, p97: 5.8 },
    bmi: { p3: 12.9, p15: 13.9, p50: 15.1, p85: 16.3, p97: 17.4 }
  },
  {
    month: 2,
    height: { p3: 54.4, p15: 56.4, p50: 58.4, p85: 60.4, p97: 62.4 },
    weight: { p3: 4.3, p15: 4.9, p50: 5.6, p85: 6.3, p97: 7.1 },
    bmi: { p3: 14.1, p15: 15.1, p50: 16.3, p85: 17.5, p97: 18.6 }
  },
  {
    month: 3,
    height: { p3: 57.3, p15: 59.4, p50: 61.4, p85: 63.5, p97: 65.5 },
    weight: { p3: 5.0, p15: 5.7, p50: 6.4, p85: 7.2, p97: 8.0 },
    bmi: { p3: 14.6, p15: 15.6, p50: 16.8, p85: 18.0, p97: 19.1 }
  },
  {
    month: 4,
    height: { p3: 59.7, p15: 61.8, p50: 63.9, p85: 66.0, p97: 68.0 },
    weight: { p3: 5.6, p15: 6.3, p50: 7.0, p85: 7.8, p97: 8.7 },
    bmi: { p3: 14.7, p15: 15.7, p50: 16.9, p85: 18.1, p97: 19.2 }
  },
  {
    month: 6,
    height: { p3: 63.3, p15: 65.5, p50: 67.6, p85: 69.8, p97: 71.9 },
    weight: { p3: 6.4, p15: 7.1, p50: 7.9, p85: 8.8, p97: 9.8 },
    bmi: { p3: 14.6, p15: 15.6, p50: 16.8, p85: 18.0, p97: 19.1 }
  },
  {
    month: 9,
    height: { p3: 67.5, p15: 69.7, p50: 72.0, p85: 74.2, p97: 76.5 },
    weight: { p3: 7.1, p15: 8.0, p50: 8.9, p85: 9.9, p97: 11.0 },
    bmi: { p3: 14.4, p15: 15.4, p50: 16.5, p85: 17.7, p97: 18.8 }
  },
  {
    month: 12,
    height: { p3: 71.0, p15: 73.3, p50: 75.7, p85: 78.1, p97: 80.5 },
    weight: { p3: 7.7, p15: 8.6, p50: 9.6, p85: 10.8, p97: 12.0 },
    bmi: { p3: 14.1, p15: 15.1, p50: 16.2, p85: 17.4, p97: 18.5 }
  },
  {
    month: 15,
    height: { p3: 74.1, p15: 76.5, p50: 79.1, p85: 81.6, p97: 84.1 },
    weight: { p3: 8.3, p15: 9.2, p50: 10.3, p85: 11.5, p97: 12.8 },
    bmi: { p3: 13.9, p15: 14.9, p50: 16.0, p85: 17.2, p97: 18.3 }
  },
  {
    month: 18,
    height: { p3: 76.9, p15: 79.4, p50: 82.3, p85: 84.9, p97: 87.7 },
    weight: { p3: 8.8, p15: 9.8, p50: 10.9, p85: 12.2, p97: 13.7 },
    bmi: { p3: 13.7, p15: 14.7, p50: 15.8, p85: 17.0, p97: 18.1 }
  },
  {
    month: 24,
    height: { p3: 81.7, p15: 84.4, p50: 87.1, p85: 90.0, p97: 92.4 },
    weight: { p3: 9.7, p15: 10.8, p50: 12.2, p85: 13.6, p97: 15.3 },
    bmi: { p3: 13.5, p15: 14.4, p50: 15.5, p85: 16.7, p97: 17.9 }
  },
  {
    month: 30,
    height: { p3: 85.1, p15: 88.0, p50: 91.9, p85: 94.7, p97: 97.4 },
    weight: { p3: 10.5, p15: 11.8, p50: 13.3, p85: 15.0, p97: 16.9 },
    bmi: { p3: 13.3, p15: 14.2, p50: 15.3, p85: 16.5, p97: 17.7 }
  },
  {
    month: 36,
    height: { p3: 88.7, p15: 92.4, p50: 96.1, p85: 100.0, p97: 103.5 },
    weight: { p3: 11.3, p15: 12.7, p50: 14.3, p85: 16.2, p97: 18.3 },
    bmi: { p3: 13.2, p15: 14.1, p50: 15.1, p85: 16.3, p97: 17.5 }
  },
  {
    month: 42,
    height: { p3: 92.1, p15: 96.0, p50: 99.9, p85: 104.0, p97: 107.8 },
    weight: { p3: 12.0, p15: 13.6, p50: 15.3, p85: 17.4, p97: 19.7 },
    bmi: { p3: 13.0, p15: 13.9, p50: 15.0, p85: 16.2, p97: 17.4 }
  },
  {
    month: 48,
    height: { p3: 94.9, p15: 99.1, p50: 103.3, p85: 107.6, p97: 111.7 },
    weight: { p3: 12.7, p15: 14.4, p50: 16.3, p85: 18.6, p97: 21.2 },
    bmi: { p3: 12.9, p15: 13.8, p50: 14.9, p85: 16.1, p97: 17.3 }
  },
  {
    month: 54,
    height: { p3: 97.8, p15: 102.2, p50: 106.7, p85: 111.1, p97: 115.3 },
    weight: { p3: 13.4, p15: 15.2, p50: 17.3, p85: 19.8, p97: 22.7 },
    bmi: { p3: 12.8, p15: 13.7, p50: 14.8, p85: 16.0, p97: 17.2 }
  },
  {
    month: 60,
    height: { p3: 100.7, p15: 105.3, p50: 110.0, p85: 114.6, p97: 119.2 },
    weight: { p3: 14.1, p15: 16.0, p50: 18.3, p85: 21.0, p97: 24.2 },
    bmi: { p3: 12.7, p15: 13.6, p50: 14.7, p85: 16.0, p97: 17.2 }
  },
  {
    month: 72,
    height: { p3: 106.1, p15: 111.0, p50: 116.0, p85: 121.0, p97: 125.8 },
    weight: { p3: 15.6, p15: 17.8, p50: 20.5, p85: 23.8, p97: 27.8 },
    bmi: { p3: 12.6, p15: 13.5, p50: 14.6, p85: 16.0, p97: 17.4 }
  },
  {
    month: 84,
    height: { p3: 111.2, p15: 116.4, p50: 121.7, p85: 127.0, p97: 132.2 },
    weight: { p3: 17.4, p15: 20.0, p50: 22.9, p85: 27.1, p97: 32.1 },
    bmi: { p3: 12.6, p15: 13.5, p50: 14.7, p85: 16.3, p97: 18.0 }
  },
  {
    month: 96,
    height: { p3: 116.0, p15: 121.6, p50: 127.3, p85: 132.9, p97: 138.4 },
    weight: { p3: 19.3, p15: 22.4, p50: 26.0, p85: 31.0, p97: 37.3 },
    bmi: { p3: 12.7, p15: 13.6, p50: 15.0, p85: 16.8, p97: 18.9 }
  },
  {
    month: 108,
    height: { p3: 120.8, p15: 126.6, p50: 132.6, p85: 138.6, p97: 144.5 },
    weight: { p3: 21.4, p15: 25.1, p50: 29.5, p85: 35.7, p97: 43.5 },
    bmi: { p3: 12.9, p15: 13.8, p50: 15.4, p85: 17.5, p97: 20.1 }
  },
  {
    month: 120,
    height: { p3: 125.0, p15: 131.4, p50: 137.8, p85: 144.2, p97: 150.4 },
    weight: { p3: 23.8, p15: 28.1, p50: 33.7, p85: 41.3, p97: 51.0 },
    bmi: { p3: 13.1, p15: 14.2, p50: 16.0, p85: 18.5, p97: 21.6 }
  },
  {
    month: 132,
    height: { p3: 129.4, p15: 136.2, p50: 143.1, p85: 150.0, p97: 156.8 },
    weight: { p3: 26.4, p15: 31.6, p50: 38.6, p85: 48.0, p97: 59.8 },
    bmi: { p3: 13.5, p15: 14.7, p50: 16.7, p85: 19.7, p97: 23.2 }
  },
  {
    month: 144,
    height: { p3: 134.3, p15: 141.6, p50: 149.1, p85: 156.6, p97: 164.0 },
    weight: { p3: 29.5, p15: 35.8, p50: 44.5, p85: 55.7, p97: 69.2 },
    bmi: { p3: 14.0, p15: 15.3, p50: 17.6, p85: 21.1, p97: 25.0 }
  },
  {
    month: 156,
    height: { p3: 140.2, p15: 148.1, p50: 156.0, p85: 163.9, p97: 171.8 },
    weight: { p3: 33.2, p15: 40.8, p50: 51.0, p85: 64.0, p97: 78.5 },
    bmi: { p3: 14.6, p15: 16.0, p50: 18.6, p85: 22.4, p97: 26.6 }
  },
  {
    month: 168,
    height: { p3: 146.4, p15: 154.5, p50: 162.4, p85: 170.3, p97: 178.2 },
    weight: { p3: 37.6, p15: 46.2, p50: 57.5, p85: 71.8, p97: 86.8 },
    bmi: { p3: 15.2, p15: 16.7, p50: 19.5, p85: 23.6, p97: 27.9 }
  },
  {
    month: 180,
    height: { p3: 151.7, p15: 159.6, p50: 167.5, p85: 175.4, p97: 183.1 },
    weight: { p3: 42.1, p15: 51.4, p50: 63.3, p85: 78.0, p97: 93.1 },
    bmi: { p3: 15.8, p15: 17.4, p50: 20.3, p85: 24.5, p97: 28.8 }
  },
  {
    month: 192,
    height: { p3: 155.1, p15: 162.8, p50: 170.8, p85: 178.8, p97: 186.2 },
    weight: { p3: 45.8, p15: 55.4, p50: 67.7, p85: 82.5, p97: 97.4 },
    bmi: { p3: 16.3, p15: 18.0, p50: 20.9, p85: 25.1, p97: 29.3 }
  },
  {
    month: 204,
    height: { p3: 157.0, p15: 164.5, p50: 172.7, p85: 180.9, p97: 188.0 },
    weight: { p3: 48.4, p15: 58.1, p50: 70.4, p85: 85.1, p97: 99.8 },
    bmi: { p3: 16.7, p15: 18.4, p50: 21.3, p85: 25.4, p97: 29.6 }
  },
  {
    month: 216,
    height: { p3: 158.0, p15: 165.4, p50: 173.5, p85: 181.6, p97: 189.0 },
    weight: { p3: 50.0, p15: 59.9, p50: 72.0, p85: 86.8, p97: 101.5 },
    bmi: { p3: 17.0, p15: 18.7, p50: 21.6, p85: 25.7, p97: 30.0 }
  }
];

export const GIRL_STANDARDS: AgeStandard[] = [
  // 0 months (Birth)
  {
    month: 0,
    height: { p3: 45.4, p15: 47.2, p50: 49.1, p85: 51.0, p97: 52.9 },
    weight: { p3: 2.4, p15: 2.8, p50: 3.2, p85: 3.7, p97: 4.2 },
    bmi: { p3: 10.9, p15: 12.0, p50: 13.3, p85: 14.6, p97: 15.7 }
  },
  {
    month: 1,
    height: { p3: 49.8, p15: 51.7, p50: 53.7, p85: 55.6, p97: 57.6 },
    weight: { p3: 3.2, p15: 3.6, p50: 4.2, p85: 4.8, p97: 5.5 },
    bmi: { p3: 12.5, p15: 13.6, p50: 14.8, p85: 16.1, p97: 17.2 }
  },
  {
    month: 2,
    height: { p3: 53.0, p15: 55.0, p50: 57.1, p85: 59.1, p97: 61.1 },
    weight: { p3: 3.9, p15: 4.5, p50: 5.1, p85: 5.8, p97: 6.6 },
    bmi: { p3: 13.5, p15: 14.6, p50: 15.8, p85: 17.1, p97: 18.2 }
  },
  {
    month: 3,
    height: { p3: 55.6, p15: 57.7, p50: 59.8, p85: 61.9, p97: 64.0 },
    weight: { p3: 4.5, p15: 5.2, p50: 5.8, p85: 6.6, p97: 7.5 },
    bmi: { p3: 13.8, p15: 14.9, p50: 16.2, p85: 17.5, p97: 18.6 }
  },
  {
    month: 4,
    height: { p3: 57.8, p15: 59.9, p50: 62.1, p85: 64.3, p97: 66.4 },
    weight: { p3: 5.0, p15: 5.7, p50: 6.4, p85: 7.3, p97: 8.2 },
    bmi: { p3: 13.8, p15: 14.9, p50: 16.2, p85: 17.5, p97: 18.6 }
  },
  {
    month: 6,
    height: { p3: 61.2, p15: 63.5, p50: 65.7, p85: 68.0, p97: 70.3 },
    weight: { p3: 5.7, p15: 6.5, p50: 7.3, p85: 8.2, p97: 9.3 },
    bmi: { p3: 13.6, p15: 14.7, p50: 16.0, p85: 17.3, p97: 18.5 }
  },
  {
    month: 9,
    height: { p3: 65.3, p15: 67.7, p50: 70.1, p85: 72.6, p97: 75.0 },
    weight: { p3: 6.5, p15: 7.3, p50: 8.2, p85: 9.3, p97: 10.5 },
    bmi: { p3: 13.4, p15: 14.5, p50: 15.7, p85: 17.1, p97: 18.3 }
  },
  {
    month: 12,
    height: { p3: 68.9, p15: 71.4, p50: 74.0, p85: 76.6, p97: 79.2 },
    weight: { p3: 7.0, p15: 8.0, p50: 8.9, p85: 10.1, p97: 11.5 },
    bmi: { p3: 13.1, p15: 14.2, p50: 15.4, p85: 16.8, p97: 18.0 }
  },
  {
    month: 15,
    height: { p3: 72.0, p15: 74.6, p50: 77.5, p85: 80.2, p97: 83.0 },
    weight: { p3: 7.6, p15: 8.6, p50: 9.6, p85: 10.9, p97: 12.4 },
    bmi: { p3: 12.9, p15: 14.0, p50: 15.2, p85: 16.6, p97: 17.8 }
  },
  {
    month: 18,
    height: { p3: 74.9, p15: 77.6, p50: 80.7, p85: 83.5, p97: 86.5 },
    weight: { p3: 8.1, p15: 9.2, p50: 10.2, p85: 11.6, p97: 13.2 },
    bmi: { p3: 12.7, p15: 13.8, p50: 15.0, p85: 16.4, p97: 17.6 }
  },
  {
    month: 24,
    height: { p3: 79.7, p15: 82.7, p50: 85.7, p85: 88.7, p97: 91.3 },
    weight: { p3: 9.0, p15: 10.1, p50: 11.5, p85: 13.0, p97: 14.8 },
    bmi: { p3: 12.5, p15: 13.5, p50: 14.7, p85: 16.1, p97: 17.4 }
  },
  {
    month: 30,
    height: { p3: 83.6, p15: 86.7, p50: 90.7, p85: 93.6, p97: 96.3 },
    weight: { p3: 9.8, p15: 11.1, p50: 12.7, p85: 14.3, p97: 16.4 },
    bmi: { p3: 12.3, p15: 13.3, p50: 14.5, p85: 15.9, p97: 17.2 }
  },
  {
    month: 36,
    height: { p3: 87.4, p15: 91.2, p50: 95.1, p85: 99.0, p97: 102.7 },
    weight: { p3: 10.8, p15: 12.2, p50: 13.9, p85: 15.8, p97: 18.1 },
    bmi: { p3: 12.2, p15: 13.2, p50: 14.4, p85: 15.8, p97: 17.1 }
  },
  {
    month: 42,
    height: { p3: 90.9, p15: 94.9, p50: 99.0, p85: 103.1, p97: 107.0 },
    weight: { p3: 11.6, p15: 13.1, p50: 15.0, p85: 17.2, p97: 19.8 },
    bmi: { p3: 12.1, p15: 13.1, p50: 14.3, p85: 15.7, p97: 17.1 }
  },
  {
    month: 48,
    height: { p3: 94.1, p15: 98.3, p50: 102.7, p85: 107.1, p97: 111.1 },
    weight: { p3: 12.3, p15: 14.0, p50: 16.1, p85: 18.5, p97: 21.5 },
    bmi: { p3: 12.0, p15: 13.0, p50: 14.2, p85: 15.7, p97: 17.1 }
  },
  {
    month: 54,
    height: { p3: 97.0, p15: 101.4, p50: 106.2, p85: 110.7, p97: 114.9 },
    weight: { p3: 13.0, p15: 14.9, p50: 17.2, p85: 19.9, p97: 23.2 },
    bmi: { p3: 11.9, p15: 12.9, p50: 14.2, p85: 15.7, p97: 17.2 }
  },
  {
    month: 60,
    height: { p3: 99.9, p15: 104.7, p50: 109.4, p85: 114.2, p97: 118.8 },
    weight: { p3: 13.7, p15: 15.8, p50: 18.2, p85: 21.2, p97: 24.9 },
    bmi: { p3: 11.8, p15: 12.8, p50: 14.1, p85: 15.7, p97: 17.3 }
  },
  {
    month: 72,
    height: { p3: 104.9, p15: 110.0, p50: 115.1, p85: 120.2, p97: 125.0 },
    weight: { p3: 15.0, p15: 17.4, p50: 20.2, p85: 23.8, p97: 28.2 },
    bmi: { p3: 11.7, p15: 12.7, p50: 14.0, p85: 15.7, p97: 17.5 }
  },
  {
    month: 84,
    height: { p3: 110.0, p15: 115.4, p50: 120.8, p85: 126.2, p97: 131.4 },
    weight: { p3: 16.8, p15: 19.6, p50: 22.4, p85: 26.8, p97: 32.2 },
    bmi: { p3: 11.7, p15: 12.7, p50: 14.1, p85: 16.0, p97: 18.2 }
  },
  {
    month: 96,
    height: { p3: 115.0, p15: 120.7, p50: 126.4, p85: 132.1, p97: 137.6 },
    weight: { p3: 18.6, p15: 21.8, p50: 25.4, p85: 30.6, p97: 37.4 },
    bmi: { p3: 11.8, p15: 12.8, p50: 14.3, p85: 16.5, p97: 19.1 }
  },
  {
    month: 108,
    height: { p3: 120.0, p15: 126.0, p50: 132.0, p85: 138.0, p97: 143.8 },
    weight: { p3: 20.8, p15: 24.6, p50: 29.0, p85: 35.4, p97: 43.8 },
    bmi: { p3: 12.0, p15: 13.0, p50: 14.7, p85: 17.2, p97: 20.2 }
  },
  {
    month: 120,
    height: { p3: 125.0, p15: 131.3, p50: 137.9, p85: 144.3, p97: 150.3 },
    weight: { p3: 23.2, p15: 27.8, p50: 33.3, p85: 41.2, p97: 51.2 },
    bmi: { p3: 12.2, p15: 13.3, p50: 15.2, p85: 18.0, p97: 21.5 }
  },
  {
    month: 132,
    height: { p3: 130.1, p15: 136.9, p50: 143.8, p85: 150.8, p97: 157.1 },
    weight: { p3: 26.2, p15: 31.8, p50: 38.5, p85: 47.9, p97: 59.5 },
    bmi: { p3: 12.5, p15: 13.7, p50: 15.8, p85: 19.0, p97: 22.8 }
  },
  {
    month: 144,
    height: { p3: 135.2, p15: 142.4, p50: 149.8, p85: 157.0, p97: 163.6 },
    weight: { p3: 29.8, p15: 36.4, p50: 44.4, p85: 55.0, p97: 67.5 },
    bmi: { p3: 13.0, p15: 14.2, p50: 16.5, p85: 20.0, p97: 24.1 }
  },
  {
    month: 156,
    height: { p3: 140.0, p15: 147.1, p50: 154.5, p85: 161.7, p97: 168.1 },
    weight: { p3: 33.5, p15: 40.8, p50: 49.9, p85: 61.2, p97: 74.0 },
    bmi: { p3: 13.4, p15: 14.8, p50: 17.2, p85: 20.9, p97: 25.1 }
  },
  {
    month: 168,
    height: { p3: 143.6, p15: 150.3, p50: 157.6, p85: 164.7, p97: 171.0 },
    weight: { p3: 37.0, p15: 44.6, p50: 54.0, p85: 65.8, p97: 78.5 },
    bmi: { p3: 13.8, p15: 15.3, p50: 17.8, p85: 21.6, p97: 25.8 }
  },
  {
    month: 180,
    height: { p3: 145.8, p15: 152.4, p50: 159.5, p85: 166.4, p97: 172.5 },
    weight: { p3: 39.8, p15: 47.4, p50: 56.6, p85: 68.8, p97: 81.2 },
    bmi: { p3: 14.1, p15: 15.6, p50: 18.2, p85: 22.0, p97: 26.1 }
  },
  {
    month: 192,
    height: { p3: 147.0, p15: 153.4, p50: 160.4, p85: 167.3, p97: 173.3 },
    weight: { p3: 41.6, p15: 49.2, p50: 58.2, p85: 70.4, p97: 82.5 },
    bmi: { p3: 14.3, p15: 15.8, p50: 18.4, p85: 22.2, p97: 26.3 }
  },
  {
    month: 204,
    height: { p3: 147.6, p15: 154.0, p50: 161.0, p85: 167.8, p97: 173.8 },
    weight: { p3: 42.6, p15: 50.1, p50: 59.0, p85: 71.2, p97: 83.2 },
    bmi: { p3: 14.4, p15: 15.9, p50: 18.5, p85: 22.3, p97: 26.4 }
  },
  {
    month: 216,
    height: { p3: 148.0, p15: 154.4, p50: 161.4, p85: 168.2, p97: 174.2 },
    weight: { p3: 43.1, p15: 50.7, p50: 59.5, p85: 71.8, p97: 84.0 },
    bmi: { p3: 14.5, p15: 16.0, p50: 18.6, p85: 22.4, p97: 26.5 }
  }
];

// Linear interpolation utility to fetch exact standard percentiles for a given age in months
export function getStandardForAge(
  gender: "boy" | "girl",
  ageInMonths: number
): AgeStandard {
  const dataset = gender === "boy" ? BOY_STANDARDS : GIRL_STANDARDS;
  
  // Bound check
  if (ageInMonths <= 0) return dataset[0];
  if (ageInMonths >= dataset[dataset.length - 1].month) {
    return dataset[dataset.length - 1];
  }

  // Find surrounding interval
  let lower = dataset[0];
  let upper = dataset[dataset.length - 1];

  for (let i = 0; i < dataset.length - 1; i++) {
    if (ageInMonths >= dataset[i].month && ageInMonths <= dataset[i + 1].month) {
      lower = dataset[i];
      upper = dataset[i + 1];
      break;
    }
  }

  const range = upper.month - lower.month;
  if (range === 0) return lower;

  const fraction = (ageInMonths - lower.month) / range;

  const interpolatePercentiles = (low: Percentiles, high: Percentiles): Percentiles => {
    return {
      p3: Number((low.p3 + (high.p3 - low.p3) * fraction).toFixed(2)),
      p15: Number((low.p15 + (high.p15 - low.p15) * fraction).toFixed(2)),
      p50: Number((low.p50 + (high.p50 - low.p50) * fraction).toFixed(2)),
      p85: Number((low.p85 + (high.p85 - low.p85) * fraction).toFixed(2)),
      p97: Number((low.p97 + (high.p97 - low.p97) * fraction).toFixed(2))
    };
  };

  return {
    month: ageInMonths,
    height: interpolatePercentiles(lower.height, upper.height),
    weight: interpolatePercentiles(lower.weight, upper.weight),
    bmi: interpolatePercentiles(lower.bmi, upper.bmi)
  };
}

// Evaluates a single value against standards and returns a description + approximate percentile
export interface EvaluationResult {
  percentileText: string;
  level: "deficient" | "low_normal" | "normal" | "high_normal" | "excessive";
  levelText: string;
  percentileValue: number;
}

export function evaluateValue(
  value: number,
  standards: Percentiles
): EvaluationResult {
  if (value < standards.p3) {
    return {
      percentileText: "< 3rd",
      level: "deficient",
      levelText: "发育迟缓 / 偏低 (落后)",
      percentileValue: 1.5
    };
  } else if (value < standards.p15) {
    // Linear approximation of exact percentile
    const frac = (value - standards.p3) / (standards.p15 - standards.p3);
    const pVal = Math.round(3 + frac * 12);
    return {
      percentileText: `${pVal}th`,
      level: "low_normal",
      levelText: "偏矮 / 偏轻 (中下等)",
      percentileValue: pVal
    };
  } else if (value <= standards.p85) {
    // Math interpolations
    let pVal = 50;
    if (value < standards.p50) {
      const frac = (value - standards.p15) / (standards.p50 - standards.p15);
      pVal = Math.round(15 + frac * 35);
    } else {
      const frac = (value - standards.p50) / (standards.p85 - standards.p50);
      pVal = Math.round(50 + frac * 35);
    }
    return {
      percentileText: `${pVal}th`,
      level: "normal",
      levelText: "中等 (完全正常)",
      percentileValue: pVal
    };
  } else if (value <= standards.p97) {
    const frac = (value - standards.p85) / (standards.p97 - standards.p85);
    const pVal = Math.round(85 + frac * 12);
    return {
      percentileText: `${pVal}th`,
      level: "high_normal",
      levelText: "偏高 / 偏重 (中上等)",
      percentileValue: pVal
    };
  } else {
    return {
      percentileText: "> 97th",
      level: "excessive",
      levelText: "超高 / 超常 (上等)",
      percentileValue: 98.5
    };
  }
}

// Evaluation for BMI specifically, obesity thresholds are different from general height/weight.
export function evaluateBmi(bmi: number, standards: Percentiles): EvaluationResult {
  if (bmi < standards.p3) {
    return {
      percentileText: "< 3rd",
      level: "deficient",
      levelText: "消瘦 / 营养不良",
      percentileValue: 1.5
    };
  } else if (bmi < standards.p15) {
    const frac = (bmi - standards.p3) / (standards.p15 - standards.p3);
    const pVal = Math.round(3 + frac * 12);
    return {
      percentileText: `${pVal}th`,
      level: "low_normal",
      levelText: "偏瘦",
      percentileValue: pVal
    };
  } else if (bmi <= standards.p85) {
    let pVal = 50;
    if (bmi < standards.p50) {
      const frac = (bmi - standards.p15) / (standards.p50 - standards.p15);
      pVal = Math.round(15 + frac * 35);
    } else {
      const frac = (bmi - standards.p50) / (standards.p85 - standards.p50);
      pVal = Math.round(50 + frac * 35);
    }
    return {
      percentileText: `${pVal}th`,
      level: "normal",
      levelText: "匀称 (标准身型)",
      percentileValue: pVal
    };
  } else if (bmi <= standards.p97) {
    const frac = (bmi - standards.p85) / (standards.p97 - standards.p85);
    const pVal = Math.round(85 + frac * 12);
    return {
      percentileText: `${pVal}th`,
      level: "high_normal",
      levelText: "超重 (偏胖)",
      percentileValue: pVal
    };
  } else {
    return {
      percentileText: "> 97th",
      level: "excessive",
      levelText: "肥胖 (严重超重)",
      percentileValue: 98.5
    };
  }
}

// Convert monthly age to readable years & months
export function formatAgeInChinese(months: number): string {
  const roundedMonths = Math.round(months * 10) / 10;
  if (roundedMonths < 1) {
    const days = Math.round(months * 30.4375);
    return `${days}天`;
  }
  const years = Math.floor(roundedMonths / 12);
  const remainingMonths = Math.round(roundedMonths % 12);
  
  if (years === 0) {
    return `${remainingMonths}个月`;
  }
  if (remainingMonths === 0) {
    return `${years}岁`;
  }
  return `${years}岁${remainingMonths}个月`;
}
