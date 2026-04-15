"use client";

interface SummaryCardsProps {
  data: {
    totalIncome: number;
    totalExpense: number;
    balance: number;
    activeDebts: number;
    totalDebt: number;
  };
}

export default function SummaryCards({ data }: SummaryCardsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const cards = [
    {
      title: "Total Pemasukan",
      value: data.totalIncome,
      icon: "📈",
      color: "bg-green-500",
      textColor: "text-green-600",
    },
    {
      title: "Total Pengeluaran",
      value: data.totalExpense,
      icon: "📉",
      color: "bg-red-500",
      textColor: "text-red-600",
    },
    {
      title: "Saldo",
      value: data.balance,
      icon: "💵",
      color: "bg-blue-500",
      textColor: "text-blue-600",
    },
    {
      title: "Hutang Aktif",
      value: data.activeDebts,
      icon: "📝",
      color: "bg-orange-500",
      textColor: "text-orange-600",
      isCount: true,
      subtitle: data.totalDebt > 0 ? formatCurrency(data.totalDebt) : "",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div key={index} className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">{card.title}</p>
              <p className={`text-2xl font-bold ${card.textColor} mt-2`}>
                {card.isCount ? card.value : formatCurrency(card.value)}
              </p>
              {card.subtitle && (
                <p className="text-xs text-gray-500 mt-1">{card.subtitle}</p>
              )}
            </div>
            <div className={`${card.color} p-4 rounded-full text-white text-2xl`}>
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
