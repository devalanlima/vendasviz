import { Sale } from "@/types";

export function getTotalRevenue(sales: Sale[]): number {
  return sales.reduce((acc, sale) => acc + sale.value * sale.quantity, 0);
}

export function getTotalItems(sales: Sale[]): number {
  return sales.reduce((acc, sale) => acc + sale.quantity, 0);
}

export function getBestProduct(sales: Sale[]): { name: string; total: number } | null {
  if (sales.length === 0) return null;

  const productMap: Record<string, number> = {};
  sales.forEach((sale) => {
    const key = sale.product;
    productMap[key] = (productMap[key] || 0) + sale.quantity;
  });

  const best = Object.entries(productMap).sort((a, b) => b[1] - a[1])[0];
  return { name: best[0], total: best[1] };
}

export function getProductChartData(sales: Sale[]) {
  const productMap: Record<string, number> = {};
  sales.forEach((sale) => {
    productMap[sale.product] = (productMap[sale.product] || 0) + sale.value * sale.quantity;
  });

  return Object.entries(productMap)
    .map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);
}

export function getDailyChartData(sales: Sale[]) {
  const dayMap: Record<string, number> = {};
  sales.forEach((sale) => {
    const day = sale.date;
    dayMap[day] = (dayMap[day] || 0) + sale.value * sale.quantity;
  });

  return Object.entries(dayMap)
    .map(([date, value]) => ({
      date: formatDateShort(date),
      value: parseFloat(value.toFixed(2)),
    }))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-7);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatDateShort(dateStr: string): string {
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}`;
}

export function formatDateFull(dateStr: string): string {
  const [year, month, day] = dateStr.split("-");
  return `${day}/${month}/${year}`;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function getTodayString(): string {
  return new Date().toISOString().split("T")[0];
}
