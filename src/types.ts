export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  type: TransactionType;
  category: string;
  amount: number;
  description: string;
  createdAt: string;
}

export const CATEGORIES = {
  income: ['Penjualan Produk', 'Jasa', 'Investasi', 'Lainnya'],
  expense: ['Bahan Baku', 'Gaji Karyawan', 'Sewa Tempat', 'Utilitas', 'Pemasaran', 'Peralatan', 'Lainnya']
};
