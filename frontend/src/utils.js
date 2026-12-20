// MongoDB gives us dates like "2023-02-23T00:00:00.000Z".
// The original website shows them as 23-02-2023, so we format them the same way.
export function formatDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${day}-${month}-${date.getUTCFullYear()}`;
}
