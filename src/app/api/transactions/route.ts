import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    const where: any = { userId: session.user.id };

    if (type) {
      where.type = type;
    }

    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate);
      if (endDate) where.date.lte = new Date(endDate);
    }

    const transactions = await prisma.transaction.findMany({
      where,
      include: {
        category: true,
        pocket: true,
      },
      orderBy: { date: "desc" },
    });

    return NextResponse.json(transactions);
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return NextResponse.json(
      { error: "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { type, amount, date, categoryId, pocketId, note } = body;

    if (!type || !amount || !date || !categoryId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const transaction = await prisma.transaction.create({
      data: {
        userId: session.user.id,
        type,
        amount: parseFloat(amount),
        date: new Date(date),
        categoryId,
        pocketId: pocketId || null,
        note: note || null,
      },
      include: {
        category: true,
        pocket: true,
      },
    });

    // Update pocket balance if applicable
    if (pocketId) {
      const change = type === "EXPENSE" ? -parseFloat(amount) : parseFloat(amount);
      await prisma.pocket.update({
        where: { id: pocketId },
        data: { balance: { increment: change } },
      });
    }

    return NextResponse.json(transaction, { status: 201 });
  } catch (error) {
    console.error("Error creating transaction:", error);
    return NextResponse.json(
      { error: "Failed to create transaction" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { id, type, amount, date, categoryId, pocketId, note } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Transaction ID required" },
        { status: 400 }
      );
    }

    // Get existing transaction
    const existing = await prisma.transaction.findUnique({
      where: { id },
      include: { pocket: true },
    });

    if (!existing || existing.userId !== session.user.id) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    // Revert old pocket balance
    if (existing.pocketId) {
      const oldChange = existing.type === "EXPENSE" ? existing.amount : -existing.amount;
      await prisma.pocket.update({
        where: { id: existing.pocketId },
        data: { balance: { increment: oldChange } },
      });
    }

    // Update transaction
    const transaction = await prisma.transaction.update({
      where: { id },
      data: {
        type: type || existing.type,
        amount: amount ? parseFloat(amount) : existing.amount,
        date: date ? new Date(date) : existing.date,
        categoryId: categoryId || existing.categoryId,
        pocketId: pocketId !== undefined ? pocketId : existing.pocketId,
        note: note !== undefined ? note : existing.note,
      },
      include: {
        category: true,
        pocket: true,
      },
    });

    // Update new pocket balance
    const finalPocketId = pocketId !== undefined ? pocketId : existing.pocketId;
    const finalType = type || existing.type;
    const finalAmount = amount ? parseFloat(amount) : existing.amount;
    
    if (finalPocketId) {
      const change = finalType === "EXPENSE" ? -finalAmount : finalAmount;
      await prisma.pocket.update({
        where: { id: finalPocketId },
        data: { balance: { increment: change } },
      });
    }

    return NextResponse.json(transaction);
  } catch (error) {
    console.error("Error updating transaction:", error);
    return NextResponse.json(
      { error: "Failed to update transaction" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Transaction ID required" },
        { status: 400 }
      );
    }

    const transaction = await prisma.transaction.findUnique({
      where: { id },
      include: { pocket: true },
    });

    if (!transaction || transaction.userId !== session.user.id) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    // Revert pocket balance
    if (transaction.pocketId) {
      const change = transaction.type === "EXPENSE" ? transaction.amount : -transaction.amount;
      await prisma.pocket.update({
        where: { id: transaction.pocketId },
        data: { balance: { increment: change } },
      });
    }

    await prisma.transaction.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting transaction:", error);
    return NextResponse.json(
      { error: "Failed to delete transaction" },
      { status: 500 }
    );
  }
}
