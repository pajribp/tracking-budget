"use client";

import { useEffect, useState } from "react";

interface Category {
  id: string;
  name: string;
  icon: string;
  type: string;
}

interface Pocket {
  id: string;
  name: string;
  icon: string;
}

interface TransactionFormProps {
  onSuccess: () => void;
  editData?: any;
}

export default function TransactionForm({ onSuccess, editData }: TransactionFormProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [pockets, setPockets] = useState<Pocket[]>([]);
  const [type, setType] = useState<"INCOME" | "EXPENSE">(editData?.type || "EXPENSE");
  const [amount, setAmount] = useState(editData?.amount?.toString() || "");
  const [date, setDate] = useState(
    editData?.date ? new Date(editData.date).toISOString().split("T")[0] : new Date().toISOString().split("T")[0]
  );
  const [categoryId, setCategoryId] = useState(editData?.categoryId || "");
  const [pocketId, setPocketId] = useState(editData?.pocketId || "");
  const [note, setNote] = useState(editData?.note || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCategories();
    fetchPockets();
  }, [type]);

  const fetchCategories = async () => {
    try {
      const res = await fetch(`/api/categories?type=${type}`);
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchPockets = async () => {
    try {
      const res = await fetch("/api/pockets");
      const data = await res.json();
      setPockets(data);
    } catch (error) {
      console.error("Error fetching pockets:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!amount || !date || !categoryId) {
      setError("Semua field wajib diisi");
      setLoading(false);
      return;
    }

    try {
      const url = editData ? "/api/transactions" : "/api/transactions";
      const method = editData ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editData?.id,
          type,
          amount: parseFloat(amount),
          date,
          categoryId,
          pocketId: pocketId || null,
          note,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Gagal menyimpan transaksi");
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
        {editData ? "Edit Transaksi" : "Tambah Transaksi Baru"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tipe</label>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => setType("INCOME")}
              className={`flex-1 py-2 px-4 rounded-lg font-medium ${
                type === "INCOME" ? "bg-green-500 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              📈 Pemasukan
            </button>
            <button
              type="button"
              onClick={() => setType("EXPENSE")}
              className={`flex-1 py-2 px-4 rounded-lg font-medium ${
                type === "EXPENSE" ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              📉 Pengeluaran
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nominal</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="input-field"
            placeholder="0"
            required
            min="0"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="input-field"
            required
          >
            <option value="">Pilih Kategori</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.icon} {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Pocket (Opsional)</label>
          <select
            value={pocketId}
            onChange={(e) => setPocketId(e.target.value)}
            className="input-field"
          >
            <option value="">Tanpa Pocket</option>
            {pockets.map((pocket) => (
              <option key={pocket.id} value={pocket.id}>
                {pocket.icon} {pocket.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Catatan (Opsional)</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="input-field"
            placeholder="Tambahkan catatan..."
            rows={3}
          />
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
