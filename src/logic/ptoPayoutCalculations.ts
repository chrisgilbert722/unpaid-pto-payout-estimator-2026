export interface PtoPayoutInput {
  accruedHours: number;
  payRate: number;
  state: string;
  employerPolicy: string;
}

export interface PtoPayoutResult {
  payoutLow: number;
  payoutHigh: number;
  hoursValue: number;
  dollarPerHour: number;
  statePolicyIndicator: string;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const STATE_PTO_POLICIES: Record<string, { required: boolean; indicator: string }> = {
  'CA': { required: true, indicator: 'California requires payout of all accrued, unused vacation/PTO upon separation' },
  'CO': { required: true, indicator: 'Colorado requires payout of accrued vacation upon separation' },
  'IL': { required: true, indicator: 'Illinois requires payout of accrued vacation upon separation' },
  'MA': { required: true, indicator: 'Massachusetts requires payout of accrued vacation upon separation' },
  'NY': { required: true, indicator: 'New York requires payout if employer policy or practice establishes the benefit' },
  'MT': { required: true, indicator: 'Montana requires payout of accrued vacation upon separation' },
  'NE': { required: true, indicator: 'Nebraska requires payout of accrued vacation upon separation' },
  'ND': { required: true, indicator: 'North Dakota requires payout of accrued vacation upon separation' },
  'LA': { required: true, indicator: 'Louisiana requires payout of accrued vacation upon separation' },
  'TX': { required: false, indicator: 'Texas does not require PTO payout unless promised by employer policy' },
  'FL': { required: false, indicator: 'Florida does not require PTO payout unless promised by employer policy' },
  'PA': { required: false, indicator: 'Pennsylvania does not require PTO payout unless promised by employer policy' },
  'OH': { required: false, indicator: 'Ohio does not require PTO payout unless promised by employer policy' },
  'GA': { required: false, indicator: 'Georgia does not require PTO payout unless promised by employer policy' },
  'OTHER': { required: false, indicator: 'PTO payout requirements vary; check your specific state labor department' },
};

export function calculatePtoPayout(input: PtoPayoutInput): PtoPayoutResult {
  const statePolicy = STATE_PTO_POLICIES[input.state] ?? STATE_PTO_POLICIES['OTHER']!;
  const dollarPerHour = input.payRate;
  const hoursValue = input.accruedHours;
  const fullPayout = hoursValue * dollarPerHour;

  let payoutLow: number;
  let payoutHigh: number;

  if (statePolicy.required) {
    payoutLow = fullPayout * 0.95;
    payoutHigh = fullPayout;
  } else if (input.employerPolicy === 'pays-out') {
    payoutLow = fullPayout * 0.90;
    payoutHigh = fullPayout;
  } else if (input.employerPolicy === 'partial') {
    payoutLow = fullPayout * 0.25;
    payoutHigh = fullPayout * 0.75;
  } else {
    payoutLow = 0;
    payoutHigh = fullPayout;
  }

  const breakdown: PtoPayoutResult['breakdown'] = [
    { label: 'Accrued PTO Hours', valueLow: String(hoursValue), valueHigh: String(hoursValue) },
    { label: 'Hourly Pay Rate', valueLow: fmt(dollarPerHour), valueHigh: fmt(dollarPerHour) },
    { label: 'Full PTO Value', valueLow: fmt(fullPayout), valueHigh: fmt(fullPayout) },
    { label: 'State Requires Payout?', valueLow: statePolicy.required ? 'Yes' : 'No (Policy Dependent)', valueHigh: statePolicy.required ? 'Yes' : 'No (Policy Dependent)' },
    { label: 'Employer Policy', valueLow: formatPolicy(input.employerPolicy), valueHigh: formatPolicy(input.employerPolicy) },
    { label: 'Estimated Payout', valueLow: fmt(payoutLow), valueHigh: fmt(payoutHigh) },
  ];

  return {
    payoutLow,
    payoutHigh,
    hoursValue,
    dollarPerHour,
    statePolicyIndicator: statePolicy.indicator,
    breakdown,
  };
}

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

function formatPolicy(policy: string): string {
  switch (policy) {
    case 'pays-out': return 'Employer pays out PTO';
    case 'partial': return 'Partial payout policy';
    case 'no-payout': return 'No payout policy';
    case 'unknown': return 'Unknown / Not Sure';
    default: return 'Unknown';
  }
}
