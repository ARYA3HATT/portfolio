/**
 * Splits a display metric like "68.57%" into parts a count-up can animate.
 *
 * Only "plain number + optional non-numeric unit" animates: "68.57%", "0.8113", "98%".
 * Anything else stays static, on purpose:
 *  - ranges / comparisons ("0.69→0.81") — two numbers, nothing sensible to count
 *  - labelled stats ("p=0.0023") — counting a p-value *up* misrepresents it
 */
export type MetricParts = { value: number; decimals: number; suffix: string };

const PLAIN_METRIC = /^(\d+(?:\.(\d+))?)([^\d]*)$/;

export function parseMetric(display: string): MetricParts | null {
  const m = PLAIN_METRIC.exec(display.trim());
  if (!m) return null;
  return { value: Number(m[1]), decimals: m[2]?.length ?? 0, suffix: m[3] };
}

export function formatMetric(n: number, parts: MetricParts): string {
  return n.toFixed(parts.decimals) + parts.suffix;
}
