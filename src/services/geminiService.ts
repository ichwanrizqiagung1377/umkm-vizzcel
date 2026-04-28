import { GoogleGenAI } from '@google/genai';
import { Transaction } from '../types';
import { formatCurrency } from '../lib/utils';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function getFinancialAdvice(transactions: Transaction[]) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('API Key tidak ditemukan. Mohon konfigurasi di Secrets.');
  }

  const summary = transactions.reduce((acc, t) => {
    if (t.type === 'income') acc.income += t.amount;
    else acc.expense += t.amount;
    return acc;
  }, { income: 0, expense: 0 });

  const prompt = `
    Anda adalah penasihat keuangan ahli untuk UMKM di Indonesia.
    Berikut adalah ringkasan data transaksi bulan ini:
    - Total Pemasukan: ${formatCurrency(summary.income)}
    - Total Pengeluaran: ${formatCurrency(summary.expense)}
    - Saldo: ${formatCurrency(summary.income - summary.expense)}

    Daftar 10 transaksi terakhir:
    ${transactions.slice(0, 10).map(t => `- ${t.date}: ${t.type} ${t.category} (${formatCurrency(t.amount)}) - ${t.description}`).join('\n')}

    Berikan 3 saran singkat, praktis, dan profesional dalam bahasa Indonesia untuk membantu pemilik usaha ini mengoptimalkan arus kas mereka. 
    Gunakan format poin-poin. Jangan terlalu panjang.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || 'Tidak ada saran tersedia.';
  } catch (error) {
    console.error('Error generating advice:', error);
    return 'Maaf, gagal mendapatkan saran keuangan saat ini. Pastikan saldo kuota API tersedia.';
  }
}
