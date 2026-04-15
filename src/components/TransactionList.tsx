"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import TransactionForm from "./TransactionForm";

interface Transaction {
  id: string;
  type: "INCOME" | "EXPENSE";
  amount: number;
  date: string;
  note: string | null;
  category: {
    name: string;
    icon: string;
  } | null;
  pocket: {
    name: string;
    icon: string;
  } | null;
}

export default function TransactionList() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [filter, setFilter] = useState<"ALL" | "INCOME" | "EXPENSE">("ALL");

  useEffect(() => {
    fetchTransactions();
  }, [filter]);

  const fetchTransactions = async () => {
    try {
      const typeParam = filter === "ALL" ? "" : `&type=${filter}`;
      const res = await fetch(`/api/transactions?${typeParam}`);
      const data = await res.json();
      setTransactions(data);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus transaksi ini?")) return;

    try {
      const res = await fetch(`/api/transactions?id=${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        fetchTransactions();
      }
    } catch (error) {
      console.error("Error deleting transaction:", error);
    }
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
  };

  const handleSuccess = () => {
    setEditingTransaction(null);
    fetchTransactions();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateStr: string) => {
    return format(new Date(dateStr), "d MMM yyyy", { locale: id });
  };

  if (loading) {
    return (
      <div className="text-center py-8 text-gray-500">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        <p className="mt-4">Loading...</p>
      </div>
    );
  }

  return (
    <div>
      {editingTransaction && (
        <TransactionForm onSuccess={handleSuccess} editData={editingTransaction} />
      )}

      <div className="flex space-x-3 mb-6">
        <button
          onClick={() => setFilter("ALL")}
          className={`px-4 py-2 rounded-lg font-medium ${
            filter === "ALL" ? "bg-primary-600 text-white" : "bg-gray-200 text-gray-700"
          }`}
        >
          Semua
        </button>
        <button
          onClick={() => setFilter("INCOME")}
          className={`px-4 py-2 rounded-lg font-medium ${
            filter === "INCOME" ? "bg-green-500 text-white" : "bg-gray-200 text-gray-700"
          }`}
        >
          📈 Pemasukan
        </button>
        <button
          onClick={() => setFilter("EXPENSE")}
          className={`px-4 py-2 rounded-lg font-medium ${
            filter === "EXPENSE" ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700"
          }`}
        >
          📉 Pengeluaran
        </button>
      </div>

      {transactions.length === 0 ? (
        <div className="card text-center py-12 text-gray-500">
          Belum ada transaksi
        </div>
      ) : (
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1">
                  <span className="text-3xl">
                    {transaction.type === "INCOME" ? "📈" : "📉"}
                  </span>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">
                      {transaction.category?.icon} {transaction.category?.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatDate(transaction.date)}
                      {transaction.pocket && ` • ${transaction.pocket.icon} ${transaction.pocket.name}`}
                    </p>
                    {transaction.note && (
                      <p className="text-xs text-gray-400 mt-1">{transaction.note}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <p
                    className={`text-xl font-bold ${
                      transaction.type === "INCOME" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {transaction.type === "INCOME" ? "+" : "-"}{formatCurrency(transaction.amount)}
                  </p>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(transaction)}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(transaction.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
