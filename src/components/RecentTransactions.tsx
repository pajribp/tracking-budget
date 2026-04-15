"use client";

import { format } from "date-fns";
import { id } from "date-fns/locale";
import Link from "next/link";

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

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export default function RecentTransactions({ transactions }: RecentTransactionsProps) {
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

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Transaksi Terbaru</h2>
        <Link href="/transactions" className="text-primary-600 hover:text-primary-700 text-sm">
          Lihat Semua →
        </Link>
      </div>

      {transactions.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          Belum ada transaksi
        </div>
      ) : (
        <div className="space-y-3">
          {transactions.slice(0, 10).map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3 flex-1">
                <span className="text-2xl">
                  {transaction.type === "INCOME" ? "📈" : "📉"}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 truncate">
                    {transaction.category?.icon} {transaction.category?.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatDate(transaction.date)}
                    {transaction.pocket && ` • ${transaction.pocket.icon} ${transaction.pocket.name}`}
                  </p>
                  {transaction.note && (
                    <p className="text-xs text-gray-400 truncate">{transaction.note}</p>
                  )}
                </div>
              </div>
              <p
                className={`font-bold whitespace-nowrap ml-2 ${
                  transaction.type === "INCOME" ? "text-green-600" : "text-red-600"
                }`}
              >
                {transaction.type === "INCOME" ? "+" : "-"}{formatCurrency(transaction.amount)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
