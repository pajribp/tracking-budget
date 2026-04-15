"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface CashflowChartProps {
  data: {
    month: string;
    income: number;
    expense: number;
  }[];
}

export default function CashflowChart({ data }: CashflowChartProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Cashflow (6 Bulan Terakhir)</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={(value) => `Rp ${(value / 1000000).toFixed(0)}jt`} />
          <Tooltip formatter={(value: number) => formatCurrency(value)} />
          <Legend />
          <Bar dataKey="income" fill="#10b981" name="Pemasukan" />
          <Bar dataKey="expense" fill="#ef4444" name="Pengeluaran" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
