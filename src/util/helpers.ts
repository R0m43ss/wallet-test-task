export function groupByMonth<T extends { createdAt: Date | string }>(
  items: T[]
): Record<string, T[]> {
  return items.reduce((acc, item) => {
    const d = new Date(item.createdAt);
    const month = d.getMonth() + 1;
    const key = month;

    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(item);

    return acc;
  }, {} as Record<string, T[]>);
}