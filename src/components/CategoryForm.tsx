"use client";

import { useState } from "react";

interface CategoryFormProps {
  onSuccess: () => void;
}

const ICONS = [
  "🍔", "🚗", "🎬", "📄", "🛒", "💊", "📚", "📦",
  "💰", "💻", "📈", "🎁", "🏠", "✈️", "🎯", "💳",
  "👕", "🎮", "📱", "☕", "🍕", "🏋️", "💇", "🐾"
];

export default function CategoryForm({ onSuccess }: CategoryFormProps) {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("📦");
  const [type, setType] = useState<"INCOME" | "EXPENSE">("EXPENSE");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!name || !icon) {
      setError("Nama dan icon wajib diisi");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, icon, type }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Gagal menyimpan kategori");
      } else {
        onSuccess();
        setName("");
        setIcon("📦");
      }
    } catch (error) {
      setError("Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Tambah Kategori Baru</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tipe Kategori</label>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => setType("EXPENSE")}
              className={`flex-1 py-2 px-4 rounded-lg font-medium ${
                type === "EXPENSE" ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              📉 Pengeluaran
            </button>
            <button
              type="button"
              onClick={() => setType("INCOME")}
              className={`flex-1 py-2 px-4 rounded-lg font-medium ${
                type === "INCOME" ? "bg-green-500 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              📈 Pemasukan
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nama Kategori</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field"
            placeholder="Contoh: Makanan"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Icon</label>
          <div className="flex flex-wrap gap-2">
            {ICONS.map((ic) => (
              <button
                key={ic}
                type="button"
                onClick={() => setIcon(ic)}
                className={`text-2xl p-3 rounded-lg ${
                  icon === ic ? "bg-primary-100 border-2 border-primary-500" : "bg-gray-100 border-2 border-transparent"
                }`}
              >
                {ic}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="flex space-x-3">
          <button type="submit" disabled={loading} className="btn-primary flex-1 disabled:opacity-50">
            {loading ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
}
