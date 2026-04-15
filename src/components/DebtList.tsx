"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { id } from "date-fns/locale";

interface Debt {
  id: string;
  partyName: string;
  amount: number;
  remaining: number;
  dueDate: string | null;
  isPaid: boolean;
  type: "PAYABLE" | "RECEIVABLE";
}

export default function DebtList() {
  const [debts, setDebts] = useState<Debt[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDebts();
  }, []);

  const fetchDebts = async () => {
    try {
      const res = await fetch("/api/debts?isPaid=false");
      const data = await res.json();
      setDebts(data);
    } catch (error) {
      console.error("Error fetching debts:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "-";
    return format(new Date(dateStr), "d MMM yyyy", { locale: id });
  };

  if (loading) {
    return (
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Hutang Aktif</h2>
        </div>
        <div className="text-center py-8 text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Hutang Aktif</h2>
        <Link href="/debts" className="text-primary-600 hover:text-primary-700 text-sm">
          Kelola →
        </Link>
      </div>

      {debts.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          Tidak ada hutang aktif
        </div>
      ) : (
        <div className="space-y-3">
          {debts.slice(0, 5).map((debt) => (
            <div key={debt.id} className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-medium text-gray-800">{debt.partyName}</p>
                  <p className="text-xs text-gray-500">
                    {debt.type === "PAYABLE" ? "📕 Hutang" : "📗 Piutang"} • Jatuh tempo: {formatDate(debt.dueDate)}
                  </p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${debt.isPaid ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                  {debt.isPaid ? "Lunas" : "Belum"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${((debt.amount - debt.remaining) / debt.amount) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  {formatCurrency(debt.remaining)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
