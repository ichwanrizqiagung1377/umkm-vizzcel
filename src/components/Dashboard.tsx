import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { formatCurrency, formatDate, cn } from '../lib/utils';
import { getSummary, getTransactions } from '../services/storage';

const mockData = [
  { name: 'Sen', amount: 400000 },
  { name: 'Sel', amount: 300000 },
  { name: 'Rab', amount: 200000 },
  { name: 'Kam', amount: 500000 },
  { name: 'Jum', amount: 180000 },
  { name: 'Sab', amount: 230000 },
  { name: 'Min', amount: 340000 },
];

import { getFinancialAdvice } from '../services/geminiService';
import { Sparkles, Loader2 } from 'lucide-react';

import { startOfToday, subDays, format, isSameDay } from 'date-fns';
import { id } from 'date-fns/locale';

export default function Dashboard() {
  const summary = getSummary();
  const transactions = getTransactions();
  const recentTransactions = transactions.slice(0, 5);

  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(startOfToday(), 6 - i);
    const dayTransactions = transactions.filter(t => isSameDay(new Date(t.date), date));
    const amount = dayTransactions.reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc - t.amount, 0);
    return {
      name: format(date, 'eee', { locale: id }),
      amount: Math.max(0, amount), // For visualization purposes
    };
  });
  
  const [advice, setAdvice] = React.useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = React.useState(false);

  const handleGetAdvice = async () => {
    setLoadingAdvice(true);
    try {
      const result = await getFinancialAdvice(transactions);
      setAdvice(result);
    } catch (err) {
      setAdvice("Gagal memuat saran AI.");
    } finally {
      setLoadingAdvice(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Finansial<span className="text-brand">Ku</span> Dashboard</h2>
          <p className="text-slate-400 text-sm">Selamat datang kembali, Toko Berkah Mandiri</p>
        </div>
        <div className="bg-bg-card px-4 py-2 rounded-lg border border-slate-800 flex items-center gap-3 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">MySQL Live Connected</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Pemasukan" 
          value={summary.totalIncome} 
          icon={<ArrowUpRight className="text-brand" />} 
          color="teal" 
          trend="+12.5%"
        />
        <StatCard 
          title="Total Pengeluaran" 
          value={summary.totalExpense} 
          icon={<ArrowDownRight className="text-rose-400" />} 
          color="red" 
          trend="+3.2%"
        />
        <StatCard 
          title="Saldo Saat Ini" 
          value={summary.balance} 
          icon={<Wallet className="text-brand" />} 
          isHighlight
          color="teal"
          trend="Real-time"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="glass-card p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-white">Laporan Analisis Arus Kas</h3>
              <select className="text-[10px] font-bold uppercase tracking-wider bg-slate-900 border border-slate-800 rounded-md px-2 py-1 outline-none text-slate-400">
                <option>7 Hari Terakhir</option>
                <option>30 Hari Terakhir</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#64748b' }} 
                  />
                  <YAxis 
                    hide 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#18181b',
                      borderRadius: '12px', 
                      border: '1px solid #334155', 
                      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.5)',
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#14b8a6" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorAmount)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className={cn(
            "p-6 rounded-2xl border transition-all duration-500",
            advice ? "bg-brand/5 border-brand shadow-[0_0_30px_rgba(20,184,166,0.1)] text-white" : "bg-bg-card border-slate-800"
          )}>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className={advice ? "text-brand" : "text-slate-500"} />
                <h3 className="font-bold tracking-tight">Saran Finansial Pintar (AI)</h3>
              </div>
              {!advice && !loadingAdvice && (
                <button 
                  onClick={handleGetAdvice}
                  className="text-[10px] font-bold uppercase tracking-wider bg-brand text-gray-900 px-4 py-1.5 rounded-full hover:bg-brand/80 transition-colors"
                >
                  Mulai Analisis
                </button>
              )}
            </div>
            
            {loadingAdvice ? (
              <div className="flex items-center gap-3 py-6">
                <Loader2 className="animate-spin text-brand" size={20} />
                <p className="text-sm italic text-slate-400">Gemini sedang meninjau performa bisnis Anda...</p>
              </div>
            ) : advice ? (
              <div className="text-sm leading-relaxed whitespace-pre-wrap text-slate-200">
                {advice}
                <button 
                  onClick={() => setAdvice(null)}
                  className="mt-4 block text-[10px] font-bold uppercase tracking-wider text-brand hover:underline"
                >
                  Tutup Laporan
                </button>
              </div>
            ) : (
              <p className="text-sm text-slate-500 py-2">Klik tombol di atas untuk mendapatkan tips optimasi keuntungan berdasarkan data transaksi Anda.</p>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 glass-card p-6 flex flex-col">
          <h3 className="font-bold text-white mb-6">Aktivitas Terakhir</h3>
          <div className="space-y-4 flex-1">
            {recentTransactions.length > 0 ? (
              recentTransactions.map((t) => (
                <div key={t.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center",
                      t.type === 'income' ? "bg-brand/10 text-brand" : "bg-rose-500/10 text-rose-400"
                    )}>
                      {t.type === 'income' ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-200">{t.category}</p>
                      <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{formatDate(t.date)}</p>
                    </div>
                  </div>
                  <p className={cn(
                    "text-sm font-bold data-value",
                    t.type === 'income' ? "text-brand" : "text-rose-400"
                  )}>
                    {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                  </p>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-600 gap-2 opacity-30">
                <TrendingUp size={32} />
                <p className="text-xs">Kosong</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color, trend, isHighlight }: { title: string, value: number, icon: React.ReactNode, color: string, trend: string, isHighlight?: boolean }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "p-6 rounded-2xl border bg-bg-card shadow-2xl relative overflow-hidden",
        isHighlight ? "border-brand/30 ring-1 ring-brand/20" : "border-slate-800"
      )}
    >
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center border border-slate-800">
          {icon}
        </div>
        <span className={cn(
          "text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider",
          trend.startsWith('+') ? "border-brand/20 text-brand bg-brand/5" : 
          trend.startsWith('-') ? "border-rose-500/20 text-rose-400 bg-rose-500/5" : "border-slate-700 text-slate-500 bg-slate-800"
        )}>
          {trend}
        </span>
      </div>
      <div className="relative z-10">
        <p className="text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-widest">{title}</p>
        <p className={cn(
          "text-3xl font-bold data-value",
          isHighlight ? "text-brand" : "text-white"
        )}>
          {formatCurrency(value)}
        </p>
      </div>
      {isHighlight && <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-brand/5 rounded-full blur-3xl" />}
    </motion.div>
  );
}
