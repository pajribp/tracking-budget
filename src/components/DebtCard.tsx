"use client";

import { useState } from "react";
import { format, isPast, isToday } from "date-fns";
import { id } from "date-fns/locale";
import DebtForm from "./DebtForm";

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

interface DebtCardProps {
  debt: Debt;
  onUpdate: () => void;
}

export default function DebtCard({ debt, onUpdate }: DebtCardProps) {
  const [editing, setEditing] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState("");
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [loading, setLoading] = useState(false);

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

  const isOverdue = debt.dueDate && !debt.isPaid && isPast(new Date(debt.dueDate)) && !isToday(new Date(debt.dueDate));

  const handlePayment = async () => {
    if (!paymentAmount || parseFloat(paymentAmount) <= 0) return;

    setLoading(true);
    try {
      const res = await fetch("/api/debts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: debt.id,
          paymentAmount: parseFloat(paymentAmount),
        }),
      });

      if (res.ok) {
        onUpdate();
        setShowPaymentForm(false);
        setPaymentAmount("");
      }
    } catch (error) {
      console.error("Error making payment:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTogglePaid = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/debts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: debt.id,
          isPaid: !debt.isPaid,
        }),
      });

      if (res.ok) {
        onUpdate();
      }
    } catch (error) {
      console.error("Error updating debt:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Yakin ingin menghapus hutang/piutang ini?")) return;

    try {
      const res = await fetch(`/api/debts?id=${debt.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        onUpdate();
      }
    } catch (error) {
      console.error("Error deleting debt:", error);
    }
  };

  const percentage = ((debt.amount - debt.remaining) / debt.amount) * 100;

  return (
    <div className={`card hover:shadow-lg transition-shadow ${isOverdue ? "border-l-4 border-red-500" : ""}`}>
      {editing ? (
        <DebtForm
          onSuccess={() => {
            setEditing(false);
            onUpdate();
          }}
          editData={debt}
        />
      ) : (
        <>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <span className="text-3xl">
                {debt.type === "PAYABLE" ? "📕" : "📗"}
              </span>
              <div>
                <h3 className="text-lg font-bold text-gray-800">{debt.partyName}</h3>
                <p className="text-sm text-gray-500">
                  {debt.type === "PAYABLE" ? "Hutang" : "Piutang"}
                  {debt.interest > 0 && ` • Bunga: ${debt.interest}%`}
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setEditing(true)}
                className="text-primary-600 hover:text-primary-700"
                disabled={loading}
              >
                ✏️
              </button>
              <button
                onClick={handleDelete}
                className="text-red-600 hover:text-red-700"
                disabled={loading}
              >
                🗑️
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="font-semibold text-gray-800">{formatCurrency(debt.amount)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Sisa</p>
              <p className="font-semibold text-gray-800">{formatCurrency(debt.remaining)}</p>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Progress Pembayaran</span>
              <span className="font-medium">{percentage.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-primary-600 h-3 rounded-full"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
          </div>

          {debt.dueDate && (
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-600">
                Jatuh tempo: <span className="font-medium">{formatDate(debt.dueDate)}</span>
              </p>
              {isOverdue && (
                <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded-full">
                  Terlambat!
                </span>
              )}
            </div>
          )}

          {debt.note && (
            <p className="text-sm text-gray-500 mb-4 italic">&ldquo;{debt.note}&rdquo;</p>
          )}

          <div className="flex space-x-2 pt-3 border-t border-gray-200">
            {!debt.isPaid ? (
              <>
                <button
                  onClick={() => setShowPaymentForm(!showPaymentForm)}
                  className="btn-primary text-sm"
                  disabled={loading}
                >
                  💰 Bayar
                </button>
                <button
                  onClick={handleTogglePaid}
                  className="btn-secondary text-sm"
                  disabled={loading}
                >
                  ✓ Tandai Lunas
                </button>
              </>
            ) : (
              <button
                onClick={handleTogglePaid}
                className="btn-secondary text-sm"
                disabled={loading}
              >
                ↩ Tandai Belum Lunas
              </button>
            )}
          </div>

          {showPaymentForm && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium text-gray-800 mb-2">Input Pembayaran</h4>
              <div className="flex space-x-2">
                <input
                  type="number"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="input-field flex-1"
                  placeholder="Nominal pembayaran"
                  min="0"
                />
                <button
                  onClick={handlePayment}
                  disabled={loading || !paymentAmount}
                  className="btn-primary disabled:opacity-50"
                >
                  {loading ? "..." : "Bayar"}
                </button>
              </div>
            </div>
          )}

          <div className="mt-3">
            <span
              className={`px-3 py-1 text-xs rounded-full font-medium ${
                debt.isPaid
                  ? "bg-green-100 text-green-700"
                  : isOverdue
                  ? "bg-red-100 text-red-700"
                  : "bg-orange-100 text-orange-700"
              }`}
            >
              {debt.isPaid ? "Lunas" : isOverdue ? "Terlambat" : "Belum Lunas"}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
