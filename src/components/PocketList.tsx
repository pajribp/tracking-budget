"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Pocket {
  id: string;
  name: string;
  icon: string;
  balance: number;
  allocation: number;
}

export default function PocketList() {
  const [pockets, setPockets] = useState<Pocket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPockets();
  }, []);

  const fetchPockets = async () => {
    try {
      const res = await fetch("/api/pockets");
      const data = await res.json();
      setPockets(data);
    } catch (error) {
      console.error("Error fetching pockets:", error);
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

  if (loading) {
    return (
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Pocket</h2>
        </div>
        <div className="text-center py-8 text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Pocket</h2>
        <Link href="/pockets" className="text-primary-600 hover:text-primary-700 text-sm">
          Kelola →
        </Link>
      </div>

      {pockets.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          Belum ada pocket
        </div>
      ) : (
        <div className="space-y-3">
          {pockets.map((pocket) => (
            <div key={pocket.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{pocket.icon}</span>
                <div>
                  <p className="font-medium text-gray-800">{pocket.name}</p>
                  <p className="text-sm text-gray-500">
                    Alokasi: {formatCurrency(pocket.allocation)}
                  </p>
                </div>
              </div>
              <p className={`font-bold ${pocket.balance >= 0 ? "text-green-600" : "text-red-600"}`}>
                {formatCurrency(pocket.balance)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
