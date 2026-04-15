"use client";

import { useState } from "react";

interface Category {
  id: string;
  name: string;
  icon: string;
  type: "INCOME" | "EXPENSE";
  isDefault: boolean;
}

interface CategoryItemProps {
  category: Category;
  onUpdate: () => void;
}

export default function CategoryItem({ category, onUpdate }: CategoryItemProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(category.name);
  const [icon, setIcon] = useState(category.icon);
  const [loading, setLoading] = useState(false);

  const ICONS = [
    "🍔", "🚗", "🎬", "📄", "🛒", "💊", "📚", "📦",
    "💰", "💻", "📈", "🎁", "🏠", "✈️", "🎯", "💳",
    "👕", "🎮", "📱", "☕", "🍕", "🏋️", "💇", "🐾"
  ];

  const handleUpdate = async () => {
    if (!name || !icon) return;

    setLoading(true);
    try {
      const res = await fetch("/api/categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: category.id, name, icon }),
      });

      if (res.ok) {
        setEditing(false);
        onUpdate();
      }
    } catch (error) {
      console.error("Error updating category:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Yakin ingin menghapus kategori ini?")) return;

    try {
      const res = await fetch(`/api/categories?id=${category.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        onUpdate();
      }
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

  if (editing) {
    return (
      <div className="p-4 border border-gray-200 rounded-lg">
        <div className="flex items-center space-x-3 mb-3">
          <div className="flex flex-wrap gap-2">
            {ICONS.map((ic) => (
              <button
                key={ic}
                type="button"
                onClick={() => setIcon(ic)}
                className={`text-xl p-2 rounded ${
                  icon === ic ? "bg-primary-100 border-2 border-primary-500" : "bg-gray-100"
                }`}
              >
                {ic}
              </button>
            ))}
          </div>
        </div>
        <div className="flex space-x-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field flex-1"
            placeholder="Nama kategori"
          />
          <button onClick={handleUpdate} disabled={loading} className="btn-primary disabled:opacity-50">
            Simpan
          </button>
          <button onClick={() => setEditing(false)} className="btn-secondary">
            Batal
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
      <div className="flex items-center space-x-3">
        <span className="text-2xl">{category.icon}</span>
        <span className="font-medium text-gray-800">{category.name}</span>
        {category.isDefault && (
          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">
            Default
          </span>
        )}
      </div>
      {!category.isDefault && (
        <div className="flex space-x-2">
          <button
            onClick={() => setEditing(true)}
            className="text-primary-600 hover:text-primary-700"
          >
            ✏️
          </button>
          <button
            onClick={handleDelete}
            className="text-red-600 hover:text-red-700"
          >
            🗑️
          </button>
        </div>
      )}
    </div>
  );
}
