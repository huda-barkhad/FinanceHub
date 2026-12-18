export const dollars = (cents) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    cents / 100,
  );
export const matches = (row, q) =>
  Object.values(row).some((v) =>
    String(v).toLowerCase().includes(q.toLowerCase()),
  );
