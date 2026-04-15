"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import PocketForm from "@/components/PocketForm";
import PocketCard from "@/components/PocketCard";

interface Pocket {
  id: string;
  name: string;
  icon: string;
  balance: number;
  allocation: number;
}

export default function PocketsPage() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(true);
  const [pockets, setPockets] = useState<Pocket[]>([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/login");
    }
    if (status === "authenticated") {
      fetchPockets();
    }
  }, [status]);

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

  const handlePocketSaved = () => {
    setShowForm(false);
    fetchPockets();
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
            <h1 className="text-3xl font-bold text-gray-800">Pocket</h1>
            <p className="text-gray-600">Pemisahan dana berdasarkan tujuan</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? "Tutup Form" : "+ Tambah Pocket"}
          </button>
        </div>

        {showForm && <PocketForm onSuccess={handlePocketSaved} />}

        {pockets.length === 0 ? (
          <div className="card text-center py-12 text-gray-500">
            <p className="text-4xl mb-4">💰</p>
            <p>Belum ada pocket. Tambahkan pocket untuk mulai mengelompokkan dana.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pockets.map((pocket) => (
              <PocketCard key={pocket.id} pocket={pocket} onUpdate={fetchPockets} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
