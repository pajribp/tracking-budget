"use client";

import { useState } from "react";

interface DebtFormProps {
  onSuccess: () => void;
  editData?: any;
}

export default function DebtForm({ onSuccess, editData }: DebtFormProps) {
  const [type, setType] = useState<"PAYABLE" | "RECEIVABLE">(editData?.type || "PAYABLE");
  const [partyName, setPartyName] = useState(editData?.partyName || "");
  const [amount, setAmount] = useState(editData?.amount?.toString() || "");
  const [interest, setInterest] = useState(editData?.interest?.toString() || "0");
  const [dueDate, setDueDate] = useState(
    editData?.dueDate ? new Date(editData.dueDate).toISOString().split("T")[0] : ""
  );
  const [note, setNote] = useState(editData?.note || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!partyName || !amount) {
      setError("Nama pihak dan nominal wajib diisi");
      setLoading(false);
      return;
    }

    try {
      const url = editData ? "/api/debts" : "/api/debts";
      const method = editData ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editData?.id,
          type,
          partyName,
          amount: parseFloat(amount),
          interest: parseFloat(interest) || 0,
          dueDate: dueDate || null,
          note,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Gagal menyimpan data");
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
        {editData ? "Edit Hutang/Piutang" : "Tambah Hutang/Piutang Baru"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tipe</label>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => setType("PAYABLE")}
              className={`flex-1 py-2 px-4 rounded-lg font-medium ${
                type === "PAYABLE" ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              📕 Hutang (Saya berhutang)
            </button>
            <button
              type="button"
              onClick={() => setType("RECEIVABLE")}
              className={`flex-1 py-2 px-4 rounded-lg font-medium ${
                type === "RECEIVABLE" ? "bg-green-500 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              📗 Piutang (Orang berhutang ke saya)
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nama Pihak</label>
          <input
            type="text"
            value={partyName}
            onChange={(e) => setPartyName(e.target.value)}
            className="input-field"
            placeholder="Nama orang atau instansi"
            required
          />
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
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Bunga (%) (Opsional)
          </label>
          <input
            type="number"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="input-field"
            placeholder="0"
            min="0"
            step="0.01"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tanggal Jatuh Tempo (Opsional)
          </label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="input-field"
          />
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
