import { LayoutDashboard, ReceiptText, PlusCircle, LogOut } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Ringkasan', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transaksi', icon: ReceiptText },
    { id: 'add', label: 'Tambah Data', icon: PlusCircle },
  ];

  return (
    <div className="w-64 h-screen bg-bg-card border-r border-slate-800 flex flex-col fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center text-white">
            <ReceiptText size={20} />
          </div>
          Finansial<span className="text-brand">Ku</span>
        </h1>
        <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-bold">UMKM Dashboard</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group text-sm font-medium",
              activeTab === item.id
                ? "bg-brand/10 text-brand border border-brand/20 shadow-[0_0_15px_rgba(20,184,166,0.1)]"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="p-4 bg-slate-900/50 rounded-xl mb-4 border border-slate-800">
          <p className="text-xs font-semibold text-brand mb-1">Admin Utama</p>
          <p className="text-[10px] text-slate-500">MySQL Terkoneksi</p>
        </div>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors text-sm font-medium">
          <LogOut size={18} />
          Keluar
        </button>
      </div>
    </div>
  );
}
