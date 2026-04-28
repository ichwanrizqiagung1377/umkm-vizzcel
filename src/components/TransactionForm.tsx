import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Save, Calendar, Tag, FileText, Banknote } from 'lucide-react';
import { CATEGORIES, TransactionType } from '../types';
import { saveTransaction } from '../services/storage';
import { cn } from '../lib/utils';

interface TransactionFormProps {
  onSuccess: () => void;
}

export default function TransactionForm({ onSuccess }: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>('income');
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    category: CATEGORIES.income[0],
    amount: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.date) return;

    saveTransaction({
      ...formData,
      amount: parseFloat(formData.amount),
      type,
    });

    setFormData({
      date: new Date().toISOString().split('T')[0],
      category: type === 'income' ? CATEGORIES.income[0] : CATEGORIES.expense[0],
      amount: '',
      description: '',
    });
    
    onSuccess();
  };

  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    setFormData(prev => ({
      ...prev,
      category: CATEGORIES[newType][0]
    }));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto glass-card p-10 mt-10"
    >
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Catat Transaksi Baru</h2>
        <p className="text-slate-500 text-sm">Pastikan data yang Anda masukkan sudah sesuai.</p>
      </div>

      <div className="flex gap-2 p-1 bg-slate-900 border border-slate-800 rounded-xl mb-10">
        <button
          onClick={() => handleTypeChange('income')}
          className={cn(
            "flex-1 py-3 px-4 rounded-lg text-sm font-bold transition-all",
            type === 'income' ? "bg-brand text-gray-900 shadow-lg shadow-brand/20" : "text-slate-500 hover:text-white"
          )}
        >
          Pemasukan
        </button>
        <button
          onClick={() => handleTypeChange('expense')}
          className={cn(
            "flex-1 py-3 px-4 rounded-lg text-sm font-bold transition-all",
            type === 'expense' ? "bg-rose-500 text-white shadow-lg shadow-rose-500/20" : "text-slate-500 hover:text-white"
          )}
        >
          Pengeluaran
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Calendar size={14} className="text-brand" /> Tanggal
            </label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full bg-[#09090b] border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-brand transition-all font-medium text-sm text-slate-200"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Tag size={14} className="text-brand" /> Kategori
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full bg-[#09090b] border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-brand transition-all font-medium text-sm text-slate-200"
            >
              {CATEGORIES[type].map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <Banknote size={14} className="text-brand" /> Jumlah (RP)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-600 text-sm">Rp</span>
            <input
              type="number"
              required
              placeholder="0"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="w-full bg-[#09090b] border border-slate-700 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-brand transition-all font-mono text-xl font-bold text-white"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <FileText size={14} className="text-brand" /> Keterangan
          </label>
          <textarea
            rows={3}
            placeholder="Tambahkan detail..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full bg-[#09090b] border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-brand transition-all font-medium text-sm text-slate-200 resize-none"
          />
        </div>

        <button
          type="submit"
          className={cn(
            "w-full py-4 rounded-xl flex items-center justify-center gap-2 text-gray-900 font-bold text-sm shadow-xl transition-all active:scale-[0.98]",
            type === 'income' ? "bg-brand hover:bg-brand/90" : "bg-rose-500 hover:bg-rose-600 text-white"
          )}
        >
          <Save size={18} />
          Simpan Transaksi
        </button>
      </form>
    </motion.div>
  );
}
