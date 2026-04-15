# 📊 Aplikasi Tracking Pengeluaran

Aplikasi web untuk mengelola keuangan pribadi dengan fitur pencatatan transaksi, pocket system, tracking hutang, dan visualisasi data keuangan.

## 🚀 Features

### ✅ Core Features
- **💳 Pencatatan Transaksi** - Catat pemasukan dan pengeluaran harian
- **💰 Pocket System** - Pisahkan dana berdasarkan tujuan (Pengeluaran Harian, Tabungan, Investasi)
- **🏷️ Kategori Custom** - Kategori transaksi default dan custom
- **📝 Tracking Hutang** - Kelola hutang dan piutang dengan monitoring status
- **📊 Dashboard Visual** - Grafik cashflow, distribusi kategori, dan summary keuangan
- **🔐 Authentication** - Sistem login/register yang aman

### 🎯 Additional Features
- Responsive design (mobile-friendly)
- Real-time pocket balance tracking
- Debt payment progress tracking
- Due date reminders for debts
- 6-month cashflow visualization
- Expense distribution by category

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js v5
- **Charts**: Recharts
- **Date Handling**: date-fns

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Local Development

1. **Clone and install dependencies**
```bash
npm install
```

2. **Set up environment variables**
```bash
# Copy .env.example to .env.local
cp .env.example .env.local

# Update the following variables:
DATABASE_URL="postgresql://user:password@localhost:5432/pengeluaran_tracker?schema=public"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

3. **Generate Prisma client**
```bash
npx prisma generate
```

4. **Run database migrations**
```bash
npx prisma db push
```

5. **Start development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 🚀 Deployment to Vercel

### Option 1: Vercel Dashboard

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Configure environment variables:
   - `DATABASE_URL` - Your PostgreSQL connection string
   - `NEXTAUTH_SECRET` - Generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL` - Your Vercel deployment URL
5. Deploy!

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Database Setup for Production

You need a PostgreSQL database. Options include:

1. **Vercel Postgres** (Recommended)
   - Add Vercel Postgres integration in your project dashboard
   - Automatically provides `DATABASE_URL`

2. **Supabase**
   - Create a free project at [Supabase](https://supabase.com)
   - Use the provided PostgreSQL connection string

3. **Neon**
   - Serverless PostgreSQL at [Neon](https://neon.tech)
   - Free tier available

After setting up your database, run:
```bash
npx prisma db push
```

## 📁 Project Structure

```
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   ├── transactions/  # Transaction CRUD
│   │   │   ├── pockets/       # Pocket CRUD
│   │   │   ├── debts/         # Debt CRUD
│   │   │   ├── categories/    # Category CRUD
│   │   │   └── dashboard/     # Dashboard summary
│   │   ├── dashboard/         # Dashboard page
│   │   ├── transactions/      # Transaction management
│   │   ├── pockets/           # Pocket management
│   │   ├── debts/             # Debt management
│   │   ├── categories/        # Category management
│   │   └── login/             # Login/Register page
│   ├── components/            # React components
│   ├── lib/
│   │   └── prisma.ts          # Prisma client instance
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   ├── auth.ts                # NextAuth configuration
│   └── middleware.ts          # Auth middleware
├── .env.example               # Environment variables template
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | ✅ |
| `NEXTAUTH_SECRET` | Secret key for NextAuth | ✅ |
| `NEXTAUTH_URL` | Application URL | ✅ |

Generate `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
```

## 📊 Database Schema

The application uses the following models:
- **User** - User accounts
- **Transaction** - Income and expense records
- **Pocket** - Fund allocation pockets
- **Category** - Transaction categories
- **Debt** - Debt and receivables tracking

## 🎨 Pages

- **/login** - Authentication page
- **/dashboard** - Financial overview with charts
- **/transactions** - Transaction management
- **/pockets** - Pocket management
- **/debts** - Debt tracking
- **/categories** - Category customization

## 📝 Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm start          # Start production server
npm run lint       # Run ESLint
npx prisma studio  # Open Prisma GUI
```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Protected API routes
- Session management
- SQL injection protection (via Prisma)

## 🌟 Default Data

Upon registration, users receive:
- **Default Categories**:
  - Expenses: Makanan, Transportasi, Hiburan, Tagihan, Belanja, Kesehatan, Pendidikan, Lainnya
  - Income: Gaji, Freelance, Investasi, Hadiah, Lainnya

- **Default Pockets**:
  - 💰 Pengeluaran Harian
  - 🏦 Tabungan
  - 📈 Investasi

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ for better financial management
