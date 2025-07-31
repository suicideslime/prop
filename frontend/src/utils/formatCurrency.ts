// utils/formatPrice.ts
export function formatPrice(amount: number, currency: string) {
    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency,
    }).format(amount);
  }
  