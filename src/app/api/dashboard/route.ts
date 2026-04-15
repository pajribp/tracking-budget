import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { startOfMonth, endOfMonth } from "date-fns";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const month = searchParams.get("month");
    
    let startDate: Date;
    let endDate: Date;

    if (month) {
      const [year, monthNum] = month.split("-").map(Number);
      startDate = new Date(year, monthNum - 1, 1);
      endDate = new Date(year, monthNum, 0, 23, 59, 59);
    } else {
      startDate = startOfMonth(new Date());
      endDate = endOfMonth(new Date());
    }

    // Get total income and expense
    const transactions = await prisma.transaction.findMany({
      where: {
        userId: session.user.id,
        date: {
          gte: startDate,
          lte: endDate,
        },
      },
      include: {
        category: true,
      },
    });

    const totalIncome = transactions
      .filter((t: any) => t.type === "INCOME")
      .reduce((sum: number, t: any) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter((t: any) => t.type === "EXPENSE")
      .reduce((sum: number, t: any) => sum + t.amount, 0);

    // Get expenses by category
    const expensesByCategory = transactions
      .filter((t: any) => t.type === "EXPENSE")
      .reduce((acc: any, t: any) => {
        const categoryName = t.category?.name || "Lainnya";
        if (!acc[categoryName]) {
          acc[categoryName] = 0;
        }
        acc[categoryName] += t.amount;
        return acc;
      }, {});

    const expensesByCategoryArray = Object.entries(expensesByCategory).map(
      ([category, amount]) => ({ category, amount })
    );

    // Get active debts
    const activeDebts = await prisma.debt.count({
      where: {
        userId: session.user.id,
        isPaid: false,
      },
    });

    const totalDebtAmount = await prisma.debt.aggregate({
      where: {
        userId: session.user.id,
        isPaid: false,
      },
      _sum: {
        remaining: true,
      },
    });

    // Get pocket balances
    const pockets = await prisma.pocket.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    });

    const pocketBalances = pockets.map((p: any) => ({
      name: p.name,
      balance: p.balance,
      icon: p.icon,
    }));

    // Get recent transactions
    const recentTransactions = await prisma.transaction.findMany({
      where: { userId: session.user.id },
      include: {
        category: true,
        pocket: true,
      },
      orderBy: { date: "desc" },
      take: 10,
    });

    // Get cashflow data for last 6 months
    const cashflowData = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const monthStart = startOfMonth(d);
      const monthEnd = endOfMonth(d);
      const monthLabel = d.toLocaleString("id-ID", { month: "short" });

      const monthTransactions = await prisma.transaction.findMany({
        where: {
          userId: session.user.id,
          date: {
            gte: monthStart,
            lte: monthEnd,
          },
        },
      });

      const income = monthTransactions
        .filter((t: any) => t.type === "INCOME")
        .reduce((sum: number, t: any) => sum + t.amount, 0);

      const expense = monthTransactions
        .filter((t: any) => t.type === "EXPENSE")
        .reduce((sum: number, t: any) => sum + t.amount, 0);

      cashflowData.push({
        month: monthLabel,
        income,
        expense,
      });
    }

    return NextResponse.json({
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      activeDebts,
      totalDebt: totalDebtAmount._sum.remaining || 0,
      pocketBalances,
      recentTransactions,
      expensesByCategory: expensesByCategoryArray,
      cashflowData,
    });
  } catch (error) {
    console.error("Error fetching dashboard summary:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard summary" },
      { status: 500 }
    );
  }
}
