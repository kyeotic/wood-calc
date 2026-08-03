export interface Measurement {
  whole: number
  numerator: number
  denominator: number
}

export const ZERO_MEASUREMENT: Measurement = {
  whole: 0,
  numerator: 0,
  denominator: 8,
}

export function toDecimal(m: Measurement): number {
  const sign = m.whole < 0 ? -1 : 1
  return m.whole + sign * (m.denominator ? m.numerator / m.denominator : 0)
}

function gcd(a: number, b: number): number {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) {
    ;[a, b] = [b, a % b]
  }
  return a || 1
}

/** Reduce a numerator/denominator pair, e.g. 2/8 -> 1/4. */
export function reduce(
  numerator: number,
  denominator: number,
): [number, number] {
  if (numerator === 0) return [0, denominator]
  const divisor = gcd(numerator, denominator)
  return [numerator / divisor, denominator / divisor]
}

/**
 * Convert a decimal number of inches into a whole + reduced-fraction
 * measurement, rounded to the nearest 1/denominator (default 1/16").
 */
export function decimalToMeasurement(
  decimal: number,
  denominator = 16,
): Measurement {
  const sign = decimal < 0 ? -1 : 1
  const abs = Math.abs(decimal)
  let whole = Math.floor(abs)
  let numerator = Math.round((abs - whole) * denominator)

  if (numerator === denominator) {
    whole += 1
    numerator = 0
  }

  const [n, d] = reduce(numerator, denominator)
  return { whole: sign * whole, numerator: n, denominator: d }
}

/** Format a measurement as a mixed-fraction inch string, e.g. `3-3/16"`. */
export function formatMeasurement(m: Measurement): string {
  const [n, d] = reduce(m.numerator, m.denominator)
  const sign = m.whole < 0 || (m.whole === 0 && n < 0) ? '-' : ''
  const whole = Math.abs(m.whole)
  const numerator = Math.abs(n)

  if (numerator === 0) return `${sign}${whole}"`
  if (whole === 0) return `${sign}${numerator}/${d}"`
  return `${sign}${whole}-${numerator}/${d}"`
}

export function formatDecimal(decimal: number): string {
  return `${Number(decimal.toFixed(4))}"`
}
