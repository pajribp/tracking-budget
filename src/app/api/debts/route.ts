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
    const isPaid = searchParams.get("isPaid");

    const where: any = { userId: session.user.id };

    if (type) {
      where.type = type;
    }

    if (isPaid !== null && isPaid !== undefined) {
      where.isPaid = isPaid === "true";
    }

    const debts = await prisma.debt.findMany({
      where,
      orderBy: { dueDate: "asc" },
    });

    return NextResponse.json(debts);
  } catch (error) {
    console.error("Error fetching debts:", error);
    return NextResponse.json(
      { error: "Failed to fetch debts" },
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
    const { partyName, amount, interest, dueDate, type, note } = body;

    if (!partyName || !amount || !type) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const debt = await prisma.debt.create({
      data: {
        userId: session.user.id,
        partyName,
        amount: parseFloat(amount),
        remaining: parseFloat(amount),
        interest: interest ? parseFloat(interest) : 0,
        dueDate: dueDate ? new Date(dueDate) : null,
        type,
        note: note || null,
        isPaid: false,
      },
    });

    return NextResponse.json(debt, { status: 201 });
  } catch (error) {
    console.error("Error creating debt:", error);
    return NextResponse.json(
      { error: "Failed to create debt" },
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
    const { id, partyName, amount, interest, dueDate, type, note, isPaid, paymentAmount } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Debt ID required" },
        { status: 400 }
      );
    }

    const existing = await prisma.debt.findUnique({
      where: { id },
    });

    if (!existing || existing.userId !== session.user.id) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    let remaining = existing.remaining;
    let isPaidStatus = isPaid !== undefined ? isPaid : existing.isPaid;

    // If payment is made, reduce remaining
    if (paymentAmount !== undefined && paymentAmount > 0) {
      remaining = Math.max(0, existing.remaining - parseFloat(paymentAmount));
      isPaidStatus = remaining === 0;
    }

    const debt = await prisma.debt.update({
      where: { id },
      data: {
        partyName: partyName || existing.partyName,
        amount: amount ? parseFloat(amount) : existing.amount,
        remaining,
        interest: interest !== undefined ? parseFloat(interest) : existing.interest,
        dueDate: dueDate !== undefined ? new Date(dueDate) : existing.dueDate,
        type: type || existing.type,
        note: note !== undefined ? note : existing.note,
        isPaid: isPaidStatus,
      },
    });

    return NextResponse.json(debt);
  } catch (error) {
    console.error("Error updating debt:", error);
    return NextResponse.json(
      { error: "Failed to update debt" },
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
        { error: "Debt ID required" },
        { status: 400 }
      );
    }

    const existing = await prisma.debt.findUnique({
      where: { id },
    });

    if (!existing || existing.userId !== session.user.id) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    await prisma.debt.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting debt:", error);
    return NextResponse.json(
      { error: "Failed to delete debt" },
      { status: 500 }
    );
  }
}
