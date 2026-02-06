/**
 * Format amount as Indian Rupee (INR).
 * All prices in the app are stored in INR.
 */
export function formatINR(amount) {
  if (amount == null || Number.isNaN(Number(amount))) return '₹0'
  const num = Number(amount)
  return `₹${num.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
}

/**
 * Format amount as INR with decimals (e.g. for totals).
 */
export function formatINRWithDecimals(amount) {
  if (amount == null || Number.isNaN(Number(amount))) return '₹0.00'
  const num = Number(amount)
  return `₹${num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
