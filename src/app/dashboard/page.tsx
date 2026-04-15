"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import SummaryCards from "@/components/SummaryCards";
import CashflowChart from "@/components/CashflowChart";
import CategoryChart from "@/components/CategoryChart";
import PocketList from "@/components/PocketList";
import DebtList from "@/components/DebtList";
import RecentTransactions from "@/components/RecentTransactions";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<any>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      redirect("/login");
    }

    if (status === "authenticated") {
      fetchDashboardData();
    }
  }, [status]);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch("/api/dashboard");
      const data = await res.json();
      setDashboardData(data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600">Overview of your finances</p>
        </div>

        {dashboardData && (
          <>
            <SummaryCards data={dashboardData} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              <CashflowChart data={dashboardData.cashflowData} />
              <CategoryChart data={dashboardData.expensesByCategory} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              <PocketList />
              <DebtList />
              <RecentTransactions transactions={dashboardData.recentTransactions} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
