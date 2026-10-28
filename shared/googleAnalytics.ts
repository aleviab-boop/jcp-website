/** A GA4 measurement ID is public configuration, never an OAuth token or password. */
export function parseGa4MeasurementId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const id = value.trim();
  return /^G-[A-Z0-9]{6,20}$/.test(id) ? id : null;
}
