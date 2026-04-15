"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import DebtForm from "@/components/DebtForm";
import DebtCard from "@/components/DebtCard";

interface Debt {
  id: string;
  partyName: string;
  amount: number;
  remaining: number;
  interest: number;
  dueDate: string | null;
  isPaid: boolean;
  type: "PAYABLE" | "RECEIVABLE";
  note: string | null;
}

export default function DebtsPage() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(true);
  const [debts, setDebts] = useState<Debt[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<"ALL" | "ACTIVE" | "PAID">("ACTIVE");

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/login");
    }
    if (status === "authenticated") {
      fetchDebts();
    }
  }, [status, filter]);

  const fetchDebts = async () => {
    try {
      let url = "/api/debts?";
      if (filter === "ACTIVE") {
        url += "isPaid=false";
      } else if (filter === "PAID") {
        url += "isPaid=true";
      }

      const res = await fetch(url);
      const data = await res.json();
      setDebts(data);
    } catch (error) {
      console.error("Error fetching debts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDebtSaved = () => {
    setShowForm(false);
    fetchDebts();
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Hutang & Piutang</h1>
            <p className="text-gray-600">Tracking hutang dan piutang Anda</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? "Tutup Form" : "+ Tambah Hutang/Piutang"}
          </button>
        </div>

        {showForm && <DebtForm onSuccess={handleDebtSaved} />}

        <div className="flex space-x-3 mb-6">
          <button
            onClick={() => setFilter("ACTIVE")}
            className={`px-4 py-2 rounded-lg font-medium ${
              filter === "ACTIVE" ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            Aktif
          </button>
          <button
            onClick={() => setFilter("PAID")}
            className={`px-4 py-2 rounded-lg font-medium ${
              filter === "PAID" ? "bg-green-500 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            Lunas
          </button>
          <button
            onClick={() => setFilter("ALL")}
            className={`px-4 py-2 rounded-lg font-medium ${
              filter === "ALL" ? "bg-primary-600 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            Semua
          </button>
        </div>

        {debts.length === 0 ? (
          <div className="card text-center py-12 text-gray-500">
            <p className="text-4xl mb-4">📝</p>
            <p>Tidak ada data hutang/piutang</p>
          </div>
        ) : (
          <div className="space-y-4">
            {debts.map((debt) => (
              <DebtCard key={debt.id} debt={debt} onUpdate={fetchDebts} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
