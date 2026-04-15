"use client";

import { useState } from "react";
import PocketForm from "./PocketForm";

interface Pocket {
  id: string;
  name: string;
  icon: string;
  balance: number;
  allocation: number;
}

interface PocketCardProps {
  pocket: Pocket;
  onUpdate: () => void;
}

export default function PocketCard({ pocket, onUpdate }: PocketCardProps) {
  const [editing, setEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleDelete = async () => {
    try {
      const res = await fetch(`/api/pockets?id=${pocket.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        onUpdate();
      }
    } catch (error) {
      console.error("Error deleting pocket:", error);
    }
    setShowDeleteConfirm(false);
  };

  const percentage = pocket.allocation > 0 ? (pocket.balance / pocket.allocation) * 100 : 0;

  return (
    <div className="card hover:shadow-lg transition-shadow">
      {editing ? (
        <PocketForm
          onSuccess={() => {
            setEditing(false);
            onUpdate();
          }}
          editData={pocket}
        />
      ) : (
        <>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <span className="text-4xl">{pocket.icon}</span>
              <div>
                <h3 className="text-lg font-bold text-gray-800">{pocket.name}</h3>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setEditing(true)}
                className="text-primary-600 hover:text-primary-700"
              >
                ✏️
              </button>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="text-red-600 hover:text-red-700"
              >
                🗑️
              </button>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-1">Saldo Saat Ini</p>
            <p className={`text-2xl font-bold ${pocket.balance >= 0 ? "text-green-600" : "text-red-600"}`}>
              {formatCurrency(pocket.balance)}
            </p>
          </div>

          {pocket.allocation > 0 && (
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Progress</span>
                <span className="font-medium">{percentage.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${
                    percentage >= 100 ? "bg-green-500" : "bg-primary-500"
                  }`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Target: {formatCurrency(pocket.allocation)}
              </p>
            </div>
          )}

          {showDeleteConfirm && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-700 mb-2">Yakin ingin menghapus pocket ini?</p>
              <div className="flex space-x-2">
                <button onClick={handleDelete} className="btn-primary text-sm bg-red-600 hover:bg-red-700">
                  Ya, Hapus
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="btn-secondary text-sm"
                >
                  Batal
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
