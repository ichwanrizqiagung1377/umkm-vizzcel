import { motion } from 'motion/react';
import { Search, Filter, Trash2, Download, Receipt } from 'lucide-react';
import { getTransactions, deleteTransaction } from '../services/storage';
import { formatCurrency, formatDate, cn } from '../lib/utils';

interface TransactionListProps {
  onRefresh: () => void;
}

export default function TransactionList({ onRefresh }: TransactionListProps) {
  const transactions = getTransactions();

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
      deleteTransaction(id);
      onRefresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Riwayat Transaksi</h2>
          <p className="text-slate-500">Kelola dan tinjau semua catatan keuangan Anda.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-600">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input 
            type="text" 
            placeholder="Cari transaksi..." 
            className="w-full bg-[#09090b] border border-slate-800 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-brand transition-all text-sm text-slate-300"
          />
        </div>
        <div className="flex gap-2">
          <select className="bg-[#09090b] border border-slate-800 rounded-lg px-4 py-2 outline-none text-sm text-slate-400">
            <option>Semua Kategori</option>
          </select>
          <button className="px-4 py-2 bg-slate-800 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-300 hover:bg-slate-700">Filter</button>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/50 border-b border-slate-800 italic font-medium">
                <th className="px-6 py-4 text-[10px] text-slate-500 uppercase tracking-wider">Tanggal</th>
                <th className="px-6 py-4 text-[10px] text-slate-500 uppercase tracking-wider">Jenis / Kategori</th>
                <th className="px-6 py-4 text-[10px] text-slate-500 uppercase tracking-wider">Keterangan</th>
                <th className="px-6 py-4 text-[10px] text-slate-500 uppercase tracking-wider text-right">Nominal</th>
                <th className="px-6 py-4 text-[10px] text-slate-500 uppercase tracking-wider text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {transactions.length > 0 ? (
                transactions.map((t) => (
                  <motion.tr 
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    key={t.id} 
                    className="group hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-slate-300">{formatDate(t.date)}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-full",
                        t.type === 'income' ? "bg-brand/10 text-brand" : "bg-rose-500/10 text-rose-400"
                      )}>
                        {t.category.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-500 max-w-xs truncate">{t.description || '-'}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <p className={cn(
                        "text-sm font-bold data-value",
                        t.type === 'income' ? "text-brand" : "text-rose-400"
                      )}>
                        {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => handleDelete(t.id)}
                        className="p-2 text-slate-600 hover:text-rose-400 hover:bg-rose-500/5 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-700 gap-3">
                      <Receipt size={48} strokeWidth={1} />
                      <p className="text-sm font-medium">Belum ada transaksi</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
