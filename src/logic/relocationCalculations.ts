export interface RelocationInput {
  moveDistance: string;
  householdSize: string;
  serviceLevel: string;
  tempHousing: string;
  travelExpenses: string;
}

export interface RelocationResult {
  totalCostLow: number;
  totalCostHigh: number;
  movingCostLow: number;
  movingCostHigh: number;
  travelCostLow: number;
  travelCostHigh: number;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const DISTANCE_BASE: Record<string, [number, number]> = {
  'local': [800, 1500],
  'short': [2000, 4000],
  'medium': [4000, 7500],
  'long': [7000, 13000],
  'cross-country': [10000, 20000],
};

const HOUSEHOLD_MULT: Record<string, [number, number]> = {
  'studio': [0.6, 0.7],
  '1-bedroom': [0.8, 0.9],
  '2-bedroom': [1.0, 1.1],
  '3-bedroom': [1.3, 1.5],
  '4-plus': [1.6, 2.0],
};

const SERVICE_MULT: Record<string, [number, number]> = {
  'diy': [0.4, 0.5],
  'partial': [0.7, 0.85],
  'full-service': [1.0, 1.2],
  'premium': [1.3, 1.6],
};

const TEMP_HOUSING: Record<string, [number, number]> = {
  'none': [0, 0],
  '1-week': [700, 1200],
  '2-weeks': [1400, 2400],
  '1-month': [2500, 4500],
  '2-months': [5000, 9000],
};

const TRAVEL: Record<string, [number, number]> = {
  'minimal': [200, 500],
  'moderate': [500, 1200],
  'significant': [1200, 2500],
  'extensive': [2500, 5000],
};

export function calculateRelocation(input: RelocationInput): RelocationResult {
  const dist = DISTANCE_BASE[input.moveDistance] ?? DISTANCE_BASE['medium']!;
  const household = HOUSEHOLD_MULT[input.householdSize] ?? HOUSEHOLD_MULT['2-bedroom']!;
  const service = SERVICE_MULT[input.serviceLevel] ?? SERVICE_MULT['full-service']!;
  const housing = TEMP_HOUSING[input.tempHousing] ?? TEMP_HOUSING['none']!;
  const travel = TRAVEL[input.travelExpenses] ?? TRAVEL['moderate']!;

  const movingCostLow = dist[0] * household[0] * service[0];
  const movingCostHigh = dist[1] * household[1] * service[1];

  const travelCostLow = housing[0] + travel[0];
  const travelCostHigh = housing[1] + travel[1];

  const totalCostLow = movingCostLow + travelCostLow;
  const totalCostHigh = movingCostHigh + travelCostHigh;

  const breakdown: RelocationResult['breakdown'] = [
    { label: 'Base Moving Cost', valueLow: fmt(dist[0]), valueHigh: fmt(dist[1]) },
    { label: 'Household Size Multiplier', valueLow: `${household[0].toFixed(1)}x`, valueHigh: `${household[1].toFixed(1)}x` },
    { label: 'Service Level Multiplier', valueLow: `${service[0].toFixed(1)}x`, valueHigh: `${service[1].toFixed(1)}x` },
    { label: 'Moving Subtotal', valueLow: fmt(movingCostLow), valueHigh: fmt(movingCostHigh) },
    { label: 'Temporary Housing', valueLow: fmt(housing[0]), valueHigh: fmt(housing[1]) },
    { label: 'Travel Expenses', valueLow: fmt(travel[0]), valueHigh: fmt(travel[1]) },
    { label: 'Total Relocation Cost', valueLow: fmt(totalCostLow), valueHigh: fmt(totalCostHigh) },
  ];

  return { totalCostLow, totalCostHigh, movingCostLow, movingCostHigh, travelCostLow, travelCostHigh, breakdown };
}

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
