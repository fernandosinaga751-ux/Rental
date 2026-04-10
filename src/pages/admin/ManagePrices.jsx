// src/pages/admin/ManagePrices.jsx
import { useState } from "react";
import { useCars, updateCar } from "../../hooks/useFirestore";
import { Save, User, Key } from "lucide-react";
import toast from "react-hot-toast";

export default function ManagePrices() {
  const { cars, loading } = useCars();
  const [prices, setPrices] = useState({});
  const [saving, setSaving] = useState({});

  const handleChange = (id, field, value) => {
    setPrices((prev) => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  };

  const handleSave = async (car) => {
    setSaving((prev) => ({ ...prev, [car.id]: true }));
    try {
      const upd = prices[car.id] || {};
      const priceWithDriver = Number(upd.priceWithDriver ?? car.priceWithDriver ?? 0);
      const priceWithoutDriver = Number(upd.priceWithoutDriver ?? car.priceWithoutDriver ?? car.price ?? 0);
      await updateCar(car.id, {
        priceWithDriver,
        priceWithoutDriver,
        price: priceWithoutDriver,
        priceUnit: upd.priceUnit ?? car.priceUnit,
        available: upd.available !== undefined ? upd.available : car.available,
      });
      toast.success(`Harga ${car.name} diperbarui!`);
    } catch { toast.error("Gagal menyimpan."); }
    finally { setSaving((prev) => ({ ...prev, [car.id]: false })); }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl tracking-wider text-white">KELOLA HARGA</h2>
        <p className="text-white/30 text-sm mt-1">Atur harga dengan supir & lepas kunci untuk setiap unit</p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => <div key={i} className="h-32 bg-white/5 animate-pulse" />)}
        </div>
      ) : (
        <div className="space-y-4">
          {cars.map((car) => {
            const cur = prices[car.id] || {};
            return (
              <div key={car.id} className="glass border border-white/5 hover:border-gold-500/20 transition-all p-6">
                {/* Car header */}
                <div className="flex items-center gap-4 mb-6">
                  {car.image && (
                    <img src={car.image} alt={car.name} className="w-20 h-14 object-cover hidden sm:block" />
                  )}
                  <div>
                    <div className="text-white font-semibold">{car.name}</div>
                    <div className="text-white/30 text-xs font-mono">{car.type}</div>
                  </div>
                  <div className="ml-auto">
                    <select
                      defaultValue={car.available ? "1" : "0"}
                      onChange={(e) => handleChange(car.id, "available", e.target.value === "1")}
                      className="bg-dark-700 border border-white/10 text-white px-3 py-1.5 text-xs focus:outline-none"
                    >
                      <option value="1">Tersedia</option>
                      <option value="0">Tidak Tersedia</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Dengan Supir */}
                  <div className="bg-gold-500/5 border border-gold-500/20 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <User size={14} className="text-gold-500" />
                      <span className="text-gold-500 text-xs font-mono tracking-widest">HARGA DENGAN SUPIR</span>
                    </div>
                    <div className="flex items-center border border-white/10 bg-white/5">
                      <span className="text-white/30 px-3 text-sm font-mono border-r border-white/10">Rp</span>
                      <input
                        type="number"
                        defaultValue={car.priceWithDriver || 0}
                        onChange={(e) => handleChange(car.id, "priceWithDriver", e.target.value)}
                        className="bg-transparent text-white w-full py-2.5 px-3 text-sm focus:outline-none"
                        placeholder="0"
                      />
                    </div>
                    <p className="text-white/20 text-xs mt-1">Isi 0 jika tidak tersedia</p>
                  </div>

                  {/* Lepas Kunci */}
                  <div className="bg-white/2 border border-white/10 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Key size={14} className="text-white/60" />
                      <span className="text-white/50 text-xs font-mono tracking-widest">HARGA LEPAS KUNCI</span>
                    </div>
                    <div className="flex items-center border border-white/10 bg-white/5">
                      <span className="text-white/30 px-3 text-sm font-mono border-r border-white/10">Rp</span>
                      <input
                        type="number"
                        defaultValue={car.priceWithoutDriver || car.price || 0}
                        onChange={(e) => handleChange(car.id, "priceWithoutDriver", e.target.value)}
                        className="bg-transparent text-white w-full py-2.5 px-3 text-sm focus:outline-none"
                        placeholder="0"
                      />
                    </div>
                    <p className="text-white/20 text-xs mt-1">Isi 0 jika tidak tersedia</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-white/30 text-xs font-mono block mb-1">SATUAN</label>
                    <select
                      defaultValue={car.priceUnit || "/hari"}
                      onChange={(e) => handleChange(car.id, "priceUnit", e.target.value)}
                      className="bg-dark-700 border border-white/10 text-white px-3 py-2 text-sm focus:outline-none"
                    >
                      <option value="/hari">/hari</option>
                      <option value="/12 jam">/12 jam</option>
                      <option value="/jam">/jam</option>
                    </select>
                  </div>

                  <button
                    onClick={() => handleSave(car)}
                    disabled={saving[car.id]}
                    className="flex items-center gap-2 bg-gold-500 text-black px-5 py-2.5 text-sm font-semibold hover:bg-gold-400 transition-colors disabled:opacity-50"
                  >
                    <Save size={14} />
                    {saving[car.id] ? "Menyimpan..." : "Simpan Harga"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
