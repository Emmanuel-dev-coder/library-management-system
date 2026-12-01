const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  const lateMs = returnDate.getTime() - dueDate.getTime();

  if (lateMs <= 0) {
    return 0;
  }

  const lateDays = Math.ceil(lateMs / MS_PER_DAY);
  return lateDays * ratePerDay;
}