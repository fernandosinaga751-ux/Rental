// src/pages/admin/ManageArticles.jsx
import { useState } from "react";
import { useArticles, addArticle, updateArticle, deleteArticle } from "../../hooks/useFirestore";
import { Plus, Pencil, Trash2, X, Check, Upload, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";

const EMPTY = { title: "", excerpt: "", content: "", published: true };

function ArticleForm({ initial = EMPTY, onSave, onCancel, loading }) {
  const [form, setForm] = useState({ ...initial });
  const [imgFile, setImgFile] = useState(null);
  const [imgPreview, setImgPreview] = useState(initial.image || "");

  const onImg = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setImgFile(f);
    setImgPreview(URL.createObjectURL(f));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form, imgFile);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">JUDUL ARTIKEL*</label>
        <input required value={form.title} onChange={e => setForm({...form, title: e.target.value})}
          className="w-full bg-white/5 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500/50 placeholder-white/20"
          placeholder="Judul artikel yang menarik..." />
      </div>

      <div>
        <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">RINGKASAN (EXCERPT)</label>
        <textarea value={form.excerpt} onChange={e => setForm({...form, excerpt: e.target.value})} rows={2}
          className="w-full bg-white/5 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500/50 resize-none placeholder-white/20"
          placeholder="Ringkasan singkat artikel (opsional)..." />
      </div>

      <div>
        <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">ISI ARTIKEL*</label>
        <textarea required value={form.content} onChange={e => setForm({...form, content: e.target.value})} rows={10}
          className="w-full bg-white/5 border border-white/10 text-white px-4 py-2.5 text-sm focus:outline-none focus:border-gold-500/50 resize-y placeholder-white/20 font-body"
          placeholder="Tulis isi artikel lengkap di sini..." />
      </div>

      {/* Image */}
      <div>
        <label className="text-white/40 text-xs font-mono tracking-widest block mb-2">GAMBAR ARTIKEL</label>
        <div className="flex gap-4 items-start">
          {imgPreview && (
            <img src={imgPreview} alt="preview" className="w-40 h-28 object-cover border border-white/10" />
          )}
          <label className="flex items-center gap-2 bg-white/5 border border-white/10 text-white/60 hover:text-white px-4 py-2.5 text-sm cursor-pointer transition-colors">
            <Upload size={14} /> {imgPreview ? "Ganti Gambar" : "Upload Gambar"}
            <input type="file" accept="image/*" onChange={onImg} className="hidden" />
          </label>
        </div>
      </div>

      {/* Published toggle */}
      <div className="flex items-center gap-4">
        <label className="text-white/40 text-xs font-mono tracking-widest">STATUS</label>
        <button type="button"
          onClick={() => setForm({...form, published: !form.published})}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border transition-colors ${
            form.published
              ? "bg-green-500/10 border-green-500/30 text-green-400"
              : "bg-red-500/10 border-red-500/30 text-red-400"
          }`}>
          {form.published ? <Eye size={14} /> : <EyeOff size={14} />}
          {form.published ? "Dipublish" : "Draft"}
        </button>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={loading}
          className="flex items-center gap-2 bg-gold-500 text-black px-6 py-2.5 text-sm font-semibold hover:bg-gold-400 transition-colors disabled:opacity-50">
          <Check size={14} /> {loading ? "Menyimpan..." : "Simpan Artikel"}
        </button>
        <button type="button" onClick={onCancel}
          className="flex items-center gap-2 bg-white/5 border border-white/10 text-white/60 hover:text-white px-6 py-2.5 text-sm transition-colors">
          <X size={14} /> Batal
        </button>
      </div>
    </form>
  );
}

export default function ManageArticles() {
  const { articles, loading } = useArticles();
  const [mode, setMode] = useState("list");
  const [editItem, setEditItem] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleAdd = async (data, imgFile) => {
    setSaving(true);
    try {
      await addArticle(data, imgFile);
      toast.success("Artikel berhasil ditambahkan!");
      setMode("list");
    } catch { toast.error("Gagal menambahkan artikel."); }
    finally { setSaving(false); }
  };

  const handleEdit = async (data, imgFile) => {
    setSaving(true);
    try {
      await updateArticle(editItem.id, data, imgFile);
      toast.success("Artikel diperbarui!");
      setMode("list");
    } catch { toast.error("Gagal memperbarui."); }
    finally { setSaving(false); }
  };

  const handleDelete = async (a) => {
    if (!window.confirm(`Hapus artikel "${a.title}"?`)) return;
    try {
      await deleteArticle(a.id);
      toast.success("Artikel dihapus.");
    } catch { toast.error("Gagal menghapus."); }
  };

  const handleTogglePublish = async (a) => {
    try {
      await updateArticle(a.id, { published: !a.published });
      toast.success(a.published ? "Artikel dijadikan draft." : "Artikel dipublish!");
    } catch { toast.error("Gagal mengubah status."); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-3xl tracking-wider text-white">KELOLA ARTIKEL</h2>
          <p className="text-white/30 text-sm mt-1">{articles.length} artikel terdaftar</p>
        </div>
        {mode === "list" && (
          <button onClick={() => setMode("add")}
            className="flex items-center gap-2 bg-gold-500 text-black px-5 py-2.5 text-sm font-semibold hover:bg-gold-400 transition-colors">
            <Plus size={16} /> Tambah Artikel
          </button>
        )}
      </div>

      {mode === "add" && (
        <div className="glass border border-white/10 p-6">
          <h3 className="font-semibold text-white mb-6 text-lg">Tambah Artikel Baru</h3>
          <ArticleForm onSave={handleAdd} onCancel={() => setMode("list")} loading={saving} />
        </div>
      )}

      {mode === "edit" && editItem && (
        <div className="glass border border-white/10 p-6">
          <h3 className="font-semibold text-white mb-6 text-lg">Edit Artikel</h3>
          <ArticleForm initial={editItem} onSave={handleEdit} onCancel={() => setMode("list")} loading={saving} />
        </div>
      )}

      {mode === "list" && (
        <div className="space-y-3">
          {loading ? (
            [...Array(3)].map((_, i) => <div key={i} className="h-24 bg-white/5 animate-pulse" />)
          ) : articles.length === 0 ? (
            <div className="glass border border-white/5 p-12 text-center text-white/30">
              <p>Belum ada artikel. Tambahkan artikel pertama!</p>
            </div>
          ) : (
            articles.map((a) => {
              const date = a.createdAt?.toDate?.() || new Date((a.createdAt?.seconds || 0) * 1000);
              return (
                <div key={a.id} className="glass border border-white/5 p-5 hover:border-gold-500/20 transition-all flex items-start gap-4">
                  {a.image && (
                    <img src={a.image} alt={a.title} className="w-24 h-16 object-cover flex-shrink-0 hidden sm:block" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="text-white font-medium truncate">{a.title}</h3>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-white/30 text-xs font-mono">
                            {new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(date)}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-sm ${a.published !== false ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"}`}>
                            {a.published !== false ? "Dipublish" : "Draft"}
                          </span>
                        </div>
                        {a.excerpt && <p className="text-white/30 text-xs mt-1 line-clamp-1">{a.excerpt}</p>}
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button onClick={() => handleTogglePublish(a)}
                          className="text-white/40 hover:text-green-400 transition-colors p-1.5 hover:bg-white/5 rounded" title="Toggle publish">
                          {a.published !== false ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                        <button onClick={() => { setEditItem(a); setMode("edit"); }}
                          className="text-white/40 hover:text-gold-400 transition-colors p-1.5 hover:bg-white/5 rounded">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => handleDelete(a)}
                          className="text-white/40 hover:text-red-400 transition-colors p-1.5 hover:bg-red-500/10 rounded">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
