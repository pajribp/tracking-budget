"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import CategoryForm from "@/components/CategoryForm";
import CategoryItem from "@/components/CategoryItem";

interface Category {
  id: string;
  name: string;
  icon: string;
  type: "INCOME" | "EXPENSE";
  isDefault: boolean;
}

export default function CategoriesPage() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<"ALL" | "INCOME" | "EXPENSE">("EXPENSE");

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/login");
    }
    if (status === "authenticated") {
      fetchCategories();
    }
  }, [status, filter]);

  const fetchCategories = async () => {
    try {
      let url = "/api/categories?";
      if (filter !== "ALL") {
        url += `type=${filter}`;
      }

      const res = await fetch(url);
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategorySaved = () => {
    setShowForm(false);
    fetchCategories();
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
            <h1 className="text-3xl font-bold text-gray-800">Kategori</h1>
            <p className="text-gray-600">Kelola kategori transaksi</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? "Tutup Form" : "+ Tambah Kategori"}
          </button>
        </div>

        {showForm && <CategoryForm onSuccess={handleCategorySaved} />}

        <div className="flex space-x-3 mb-6">
          <button
            onClick={() => setFilter("EXPENSE")}
            className={`px-4 py-2 rounded-lg font-medium ${
              filter === "EXPENSE" ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            📉 Pengeluaran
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
            onClick={() => setFilter("ALL")}
            className={`px-4 py-2 rounded-lg font-medium ${
              filter === "ALL" ? "bg-primary-600 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            Semua
          </button>
        </div>

        {categories.length === 0 ? (
          <div className="card text-center py-12 text-gray-500">
            <p className="text-4xl mb-4">🏷️</p>
            <p>Belum ada kategori</p>
          </div>
        ) : (
          <div className="card">
            <div className="space-y-2">
              {categories.map((category) => (
                <CategoryItem
                  key={category.id}
                  category={category}
                  onUpdate={fetchCategories}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
