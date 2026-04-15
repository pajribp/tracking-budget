import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await prisma.user.create({
      data: {
        name: name || null,
        email,
        password: hashedPassword,
      },
    });

    // Create default categories for the user
    const defaultExpenseCategories = [
      { name: "Makanan", icon: "🍔", type: "EXPENSE" },
      { name: "Transportasi", icon: "🚗", type: "EXPENSE" },
      { name: "Hiburan", icon: "🎬", type: "EXPENSE" },
      { name: "Tagihan", icon: "📄", type: "EXPENSE" },
      { name: "Belanja", icon: "🛒", type: "EXPENSE" },
      { name: "Kesehatan", icon: "💊", type: "EXPENSE" },
      { name: "Pendidikan", icon: "📚", type: "EXPENSE" },
      { name: "Lainnya", icon: "📦", type: "EXPENSE" },
    ];

    const defaultIncomeCategories = [
      { name: "Gaji", icon: "💰", type: "INCOME" },
      { name: "Freelance", icon: "💻", type: "INCOME" },
      { name: "Investasi", icon: "📈", type: "INCOME" },
      { name: "Hadiah", icon: "🎁", type: "INCOME" },
      { name: "Lainnya", icon: "📦", type: "INCOME" },
    ];

    const defaultCategories = [...defaultExpenseCategories, ...defaultIncomeCategories];

    await prisma.category.createMany({
      data: defaultCategories.map((cat) => ({
        ...cat,
        userId: user.id,
        isDefault: true,
        type: cat.type as any,
      })),
    });

    // Create default pockets
    const defaultPockets = [
      { name: "Pengeluaran Harian", icon: "💰" },
      { name: "Tabungan", icon: "🏦" },
      { name: "Investasi", icon: "📈" },
    ];

    await prisma.pocket.createMany({
      data: defaultPockets.map((pocket) => ({
        ...pocket,
        userId: user.id,
        balance: 0,
        allocation: 0,
      })),
    });

    return NextResponse.json(
      { message: "User registered successfully", userId: user.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error registering user:", error);
    return NextResponse.json(
      { error: "Failed to register user" },
      { status: 500 }
    );
  }
}
