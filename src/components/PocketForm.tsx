"use client";

import { useState } from "react";

interface PocketFormProps {
  onSuccess: () => void;
  editData?: any;
}

const ICONS = ["💰", "🏦", "📈", "💵", "💳", "🎯", "🎁", "🏠", "🚗", "✈️", "📚", "💊", "🎬", "🍔", "🛒"];

export default function PocketForm({ onSuccess, editData }: PocketFormProps) {
  const [name, setName] = useState(editData?.name || "");
  const [icon, setIcon] = useState(editData?.icon || "💰");
  const [allocation, setAllocation] = useState(editData?.allocation?.toString() || "");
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
      const url = editData ? "/api/pockets" : "/api/pockets";
      const method = editData ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editData?.id,
          name,
          icon,
          allocation: allocation ? parseFloat(allocation) : 0,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Gagal menyimpan pocket");
      } else {
        onSuccess();
      }
    } catch (error) {
      setError("Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card mb-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        {editData ? "Edit Pocket" : "Tambah Pocket Baru"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nama Pocket</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field"
            placeholder="Contoh: Tabungan Liburan"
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

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Target Alokasi (Opsional)
          </label>
          <input
            type="number"
            value={allocation}
            onChange={(e) => setAllocation(e.target.value)}
            className="input-field"
            placeholder="0"
            min="0"
          />
          <p className="text-xs text-gray-500 mt-1">Target dana yang ingin dikumpulkan</p>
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
