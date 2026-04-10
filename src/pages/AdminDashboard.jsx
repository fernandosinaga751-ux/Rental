// src/pages/AdminDashboard.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCars, useArticles, useSettings } from "../hooks/useFirestore";
import {
  LayoutDashboard, Car, DollarSign, Phone, Lock, FileText,
  LogOut, Menu, X, ExternalLink, TrendingUp, Users, CheckCircle
} from "lucide-react";

// Sub-pages
import ManageCars from "./admin/ManageCars";
import ManagePrices from "./admin/ManagePrices";
import ManagePhone from "./admin/ManagePhone";
import ManagePassword from "./admin/ManagePassword";
import ManageArticles from "./admin/ManageArticles";

const MENUS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "cars", label: "Kelola Mobil", icon: Car },
  { id: "prices", label: "Kelola Harga", icon: DollarSign },
  { id: "phone", label: "Nomor HP", icon: Phone },
  { id: "articles", label: "Artikel", icon: FileText },
  { id: "password", label: "Ganti Password", icon: Lock },
];

function DashboardHome() {
  const { cars } = useCars();
  const { articles } = useArticles();
  const { settings } = useSettings();

  const stats = [
    { label: "Total Armada", value: cars.length, icon: Car, color: "text-blue-400" },
    { label: "Tersedia", value: cars.filter(c => c.available).length, icon: CheckCircle, color: "text-green-400" },
    { label: "Total Artikel", value: articles.length, icon: FileText, color: "text-purple-400" },
    { label: "Nomor WA Aktif", value: settings?.phone ? "✓" : "—", icon: Phone, color: "text-gold-400" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-4xl tracking-wider text-white mb-1">DASHBOARD</h2>
        <p className="text-white/40 text-sm">Selamat datang di panel admin 924 Sewa Mobil Medan</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="glass border border-white/5 p-6 hover:border-gold-500/20 transition-all">
            <s.icon size={24} className={`${s.color} mb-3`} />
            <div className="font-display text-4xl text-white">{s.value}</div>
            <div className="text-white/30 text-xs font-mono tracking-wider mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass border border-white/5 p-6">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <Car size={16} className="text-gold-500" /> Armada Terbaru
          </h3>
          <div className="space-y-3">
            {cars.slice(0, 4).map((car) => (
              <div key={car.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div>
                  <div className="text-white text-sm font-medium">{car.name}</div>
                  <div className="text-white/30 text-xs">{car.type}</div>
                </div>
                <div className="text-right">
                  <div className="text-gold-500 text-sm font-mono">Rp {(car.price||0).toLocaleString("id-ID")}</div>
                  <div className={`text-xs ${car.available ? "text-green-400" : "text-red-400"}`}>
                    {car.available ? "Tersedia" : "Tidak Tersedia"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass border border-white/5 p-6">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp size={16} className="text-gold-500" /> Info Cepat
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-white/50 text-sm">WhatsApp</span>
              <span className="text-white text-sm font-mono">{settings?.phone || "Belum diset"}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-white/50 text-sm">Alamat</span>
              <span className="text-white text-sm text-right max-w-48 truncate">{settings?.address || "Belum diset"}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-white/50 text-sm">Instagram</span>
              <span className="text-white text-sm">{settings?.instagram || "Belum diset"}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-white/50 text-sm">Email</span>
              <span className="text-white text-sm">{settings?.email || "Belum diset"}</span>
            </div>
          </div>
          <a href="/" target="_blank" className="mt-4 flex items-center gap-2 text-gold-500 text-sm hover:text-gold-400 transition-colors">
            <ExternalLink size={14} /> Lihat Website
          </a>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [active, setActive] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/admin");
  };

  const renderPage = () => {
    switch (active) {
      case "dashboard": return <DashboardHome />;
      case "cars": return <ManageCars />;
      case "prices": return <ManagePrices />;
      case "phone": return <ManagePhone />;
      case "articles": return <ManageArticles />;
      case "password": return <ManagePassword />;
      default: return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-dark-800 border-r border-white/5 flex flex-col transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gold-500 flex items-center justify-center font-display text-black text-lg">924</div>
            <div>
              <div className="font-display text-lg tracking-widest text-white leading-none">ADMIN</div>
              <div className="text-gold-500 text-[10px] font-mono tracking-wider">PANEL</div>
            </div>
          </div>
          <div className="mt-3 text-white/20 text-xs font-mono truncate">{user?.email}</div>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {MENUS.map((m) => (
            <button
              key={m.id}
              onClick={() => { setActive(m.id); setSidebarOpen(false); }}
              className={`admin-sidebar-item w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-sm transition-all text-left ${
                active === m.id
                  ? "active bg-gold-500/10 text-gold-400"
                  : "text-white/40 hover:text-white hover:bg-white/5"
              }`}
            >
              <m.icon size={16} />
              {m.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 rounded-sm transition-all"
          >
            <LogOut size={16} />
            Keluar
          </button>
        </div>
      </aside>

      {/* Overlay mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-dark-800/80 backdrop-blur border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <button
            className="lg:hidden text-white/60 hover:text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="hidden lg:block">
            <span className="text-white/30 text-xs font-mono tracking-widest uppercase">
              {MENUS.find(m => m.id === active)?.label || "Dashboard"}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              className="text-white/30 hover:text-gold-500 transition-colors text-xs font-mono flex items-center gap-1"
            >
              <ExternalLink size={12} /> Website
            </a>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 lg:p-10">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
