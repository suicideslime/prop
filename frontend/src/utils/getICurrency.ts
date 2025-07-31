// utils/getCurrency.ts
export async function getCurrencyFromIP(): Promise<string> {
    try {
      const res = await fetch('https://ipapi.co/json/');
      const data = await res.json();
      return data.currency || 'USD'; // fallback
    } catch (error) {
      console.error('Currency detection failed:', error);
      return 'USD';
    }
  }
  