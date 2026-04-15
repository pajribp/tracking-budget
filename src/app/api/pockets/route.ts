import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const pockets = await prisma.pocket.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(pockets);
  } catch (error) {
    console.error("Error fetching pockets:", error);
    return NextResponse.json(
      { error: "Failed to fetch pockets" },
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
    const { name, icon, allocation } = body;

    if (!name || !icon) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const pocket = await prisma.pocket.create({
      data: {
        userId: session.user.id,
        name,
        icon,
        balance: 0,
        allocation: allocation ? parseFloat(allocation) : 0,
      },
    });

    return NextResponse.json(pocket, { status: 201 });
  } catch (error) {
    console.error("Error creating pocket:", error);
    return NextResponse.json(
      { error: "Failed to create pocket" },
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
    const { id, name, icon, balance, allocation } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Pocket ID required" },
        { status: 400 }
      );
    }

    const existing = await prisma.pocket.findUnique({
      where: { id },
    });

    if (!existing || existing.userId !== session.user.id) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const pocket = await prisma.pocket.update({
      where: { id },
      data: {
        name: name || existing.name,
        icon: icon || existing.icon,
        balance: balance !== undefined ? parseFloat(balance) : existing.balance,
        allocation: allocation !== undefined ? parseFloat(allocation) : existing.allocation,
      },
    });

    return NextResponse.json(pocket);
  } catch (error) {
    console.error("Error updating pocket:", error);
    return NextResponse.json(
      { error: "Failed to update pocket" },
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
        { error: "Pocket ID required" },
        { status: 400 }
      );
    }

    const existing = await prisma.pocket.findUnique({
      where: { id },
    });

    if (!existing || existing.userId !== session.user.id) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    await prisma.pocket.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting pocket:", error);
    return NextResponse.json(
      { error: "Failed to delete pocket" },
      { status: 500 }
    );
  }
}
