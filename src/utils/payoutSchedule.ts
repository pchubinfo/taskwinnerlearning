export interface HourlyWithdrawal {
  hourIndex: number;
  user: string;
  amountCents: number;
  amountFormatted: string;
  method: string;
  timestampMs: number;
}

const HOUR_MS = 60 * 60 * 1000;
const BASE_TOTAL_PAID_CENTS = 0; // Starts at $0.00
// Launch epoch anchor (2026-12-30 12:41 PST / 20:41 UTC).
// At launch total paid is $0.00, then increases by 1 withdrawal ($5–$10) every hour (24/day) forever.
const ANCHOR_MS = Date.UTC(2026, 11, 30, 20, 41, 0);

const HANDLES = [
  '@rakib_99',
  '@tanvir_bd',
  '@sadia_m',
  '@ariful_21',
  '@nadia_k',
  '@mehedi_x',
  '@shahin_07',
  '@farhana_r',
  '@jahid_h',
  '@sumon_88',
  '@nusrat_j',
  '@imran_44',
  '@tamim_k',
  '@rifat_12',
  '@mim_islam',
  '@kamrul_55',
  '@ashik_09',
  '@tanjila_a',
  '@sakib_24',
  '@ripon_77',
  '@rubel_33',
  '@faruk_16',
  '@munna_90',
  '@jannat_s',
  '@sohel_18',
  '@tania_b',
  '@rasel_62',
  '@lima_s',
  '@nasir_31',
  '@shuvo_40',
  '@puja_m',
];

const METHODS = ['bKash', 'Nagad', 'PayPal', 'Crypto', 'VISA'] as const;

// Deterministic integer hash -> [0, 1)
function seededUnit(seed: number): number {
  let x = (seed + 0x6d2b79f5) | 0;
  x = Math.imul(x ^ (x >>> 15), x | 1);
  x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
  return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
}

const CYCLE_LENGTH = 240; // 10 days x 24 hours/day

// Deterministic amount strictly between $5.00 (500 cents) and $10.00 (1000 cents)
function amountCentsForSlot(slot: number): number {
  const r = seededUnit(slot * 7919 + 104729);
  const steps = Math.floor(r * 101); // 0..100 -> 5-cent increments
  return 500 + steps * 5;
}

const CYCLE_SUM_CENTS = (() => {
  let sum = 0;
  for (let i = 0; i < CYCLE_LENGTH; i++) {
    sum += amountCentsForSlot(i);
  }
  return sum;
})();

/**
 * Returns how many full hours (withdrawals) have completed since launch.
 * Starts at 0 (Total Paid = $0.00), then increments by 1 every hour (24/day) unlimited.
 */
export function getCompletedWithdrawalsCount(nowMs: number = Date.now()): number {
  if (nowMs <= ANCHOR_MS) return 0;
  return Math.floor((nowMs - ANCHOR_MS) / HOUR_MS);
}

export function getWithdrawalForHour(withdrawalNumber: number): HourlyWithdrawal {
  const safeIdx = Math.max(0, Math.floor(withdrawalNumber) - 1);
  const slot = safeIdx % CYCLE_LENGTH;
  const amountCents = amountCentsForSlot(slot);
  const handleIdx = Math.floor(
    seededUnit(safeIdx * 3571 + 29) * HANDLES.length
  );
  const methodIdx = Math.floor(
    seededUnit(safeIdx * 1297 + 11) * METHODS.length
  );

  return {
    hourIndex: withdrawalNumber,
    user: HANDLES[handleIdx],
    amountCents,
    amountFormatted: `$${(amountCents / 100).toFixed(2)}`,
    method: METHODS[methodIdx],
    timestampMs: ANCHOR_MS + withdrawalNumber * HOUR_MS,
  };
}

/**
 * Computes exact cumulative Total Paid in cents using O(1) math.
 * Starts at 0 ($0.00), then adds 1 payout ($5.00–$10.00) per completed hour forever.
 */
export function getTotalPaidCents(nowMs: number = Date.now()): number {
  const completedCount = getCompletedWithdrawalsCount(nowMs);
  if (completedCount <= 0) return BASE_TOTAL_PAID_CENTS;

  const fullCycles = Math.floor(completedCount / CYCLE_LENGTH);
  const remainder = completedCount % CYCLE_LENGTH;

  let addedCents = fullCycles * CYCLE_SUM_CENTS;
  for (let i = 0; i < remainder; i++) {
    addedCents += amountCentsForSlot(i);
  }

  return BASE_TOTAL_PAID_CENTS + addedCents;
}

export function getMsUntilNextHour(nowMs: number = Date.now()): number {
  if (nowMs < ANCHOR_MS) {
    return Math.max(1000, ANCHOR_MS + HOUR_MS - nowMs);
  }
  const completedCount = getCompletedWithdrawalsCount(nowMs);
  const nextTickMs = ANCHOR_MS + (completedCount + 1) * HOUR_MS;
  return Math.max(1000, nextTickMs - nowMs);
}

export function formatMinutesSince(timestampMs: number, nowMs: number = Date.now()): string {
  const diffMin = Math.max(0, Math.floor((nowMs - timestampMs) / 60000));
  if (diffMin === 0) return 'just now';
  if (diffMin === 1) return '1m ago';
  return `${diffMin}m ago`;
}

export function formatCountdownMinutes(msRemaining: number): string {
  const totalMinutes = Math.max(1, Math.ceil(msRemaining / 60000));
  if (totalMinutes >= 60) {
    const hrs = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
  }
  return `${totalMinutes}m`;
}
