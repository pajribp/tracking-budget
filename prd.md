# 📄 Product Requirements Document (PRD)
## Aplikasi Tracking Pengeluaran Harian (Personal Finance App)

---

## 1. 🎯 Tujuan Produk
Membantu individu mengelola keuangan pribadi dengan lebih terstruktur melalui:
- Pencatatan pengeluaran harian
- Pemisahan dana berdasarkan tujuan (tabungan & investasi)
- Tracking hutang secara sederhana
- Visualisasi kondisi keuangan

---

## 2. 👤 Target Pengguna
**Primary:**
- Freelancer
- Individu dengan income tidak tetap

**Secondary:**
- Karyawan
- Mahasiswa yang ingin mulai mengatur keuangan

---

## 3. 🧩 Problem Statement
Banyak individu:
- Tidak tahu kemana uang mereka habis
- Sulit memisahkan uang untuk kebutuhan vs tabungan/investasi
- Lupa mencatat hutang/piutang
- Tidak punya gambaran kondisi finansial secara keseluruhan

---

## 4. 💡 Solusi
Aplikasi berbasis web untuk:
- Mencatat pemasukan & pengeluaran harian
- Mengelompokkan dana ke dalam “pocket”
- Mencatat dan memonitor hutang
- Menyajikan laporan visual

---

## 5. 🚀 Fitur Utama

### 5.1 Pencatatan Transaksi
- Tambah pemasukan & pengeluaran
- Field:
  - Tanggal
  - Nominal
  - Kategori
  - Catatan (opsional)
  - Pocket (tujuan dana)

---

### 5.2 Pocket System (Pemisahan Dana)
User bisa membagi uang ke dalam beberapa pocket:
- 💰 Pengeluaran Harian
- 🏦 Tabungan
- 📈 Investasi

**Fungsi:**
- Set alokasi dana ke masing-masing pocket
- Tracking saldo per pocket
- Insight penggunaan per tujuan

---

### 5.3 Kategori Transaksi
Default kategori:
- Makanan
- Transportasi
- Hiburan
- Tagihan
- Lainnya

Custom kategori:
- User bisa tambah/edit kategori

---

### 5.4 Pencatatan Hutang
User dapat mencatat hutang/piutang dengan detail:

**Field:**
- Nama pihak
- Nominal
- Tanggal jatuh tempo
- Status bayar (Lunas / Belum)
- Bunga (opsional)

**Fitur tambahan:**
- Reminder jatuh tempo
- Update status bayar

---

### 5.5 Budgeting (Opsional)
- Set batas pengeluaran harian/bulanan
- Notifikasi saat mendekati/melebihi limit

---

### 5.6 Laporan & Visualisasi
- Grafik pengeluaran per kategori
- Grafik cashflow (income vs expense)
- Distribusi pocket
- Summary:
  - Total pemasukan
  - Total pengeluaran
  - Sisa saldo

---

## 6. 📊 Platform
- Web App (prioritas utama)
- Responsive (mobile-friendly)

---

## 7. 🧠 User Flow

### 7.1 Onboarding
1. User daftar/login
2. Set preferensi:
   - Kategori
   - Pocket
   - (Optional) Budget

---

### 7.2 Daily Usage
1. Input transaksi
2. Pilih kategori & pocket
3. Monitor dashboard

---

### 7.3 Hutang
1. Tambah hutang
2. Monitor status
3. Update saat dibayar

---

## 8. 🎨 Dashboard Structure

### Section:
- Summary keuangan
- Grafik pengeluaran
- Distribusi pocket
- Hutang aktif
- Recent transactions

---

## 9. 📦 Non-Functional Requirements

### Performance
- Load cepat (<2 detik)

### Security
- Data user terenkripsi
- Authentication system

### Usability
- UI simple & clean
- Input cepat (minim friction)

---

## 10. 📈 KPI (Success Metrics)
- Daily Active Users (DAU)
- Retention rate (7-day / 30-day)
- Jumlah transaksi per user
- Jumlah user yang menggunakan fitur hutang
- Jumlah user yang menggunakan pocket

---

## 11. 🔮 Future Improvements
- Integrasi dengan bank/e-wallet
- AI insight (rekomendasi pengeluaran)
- Auto categorization
- Export laporan (PDF/Excel)
- Multi-currency support

---

## 12. ⚠️ Risiko & Tantangan
- User malas input manual
- Overcomplex feature bisa bikin user drop
- Edukasi pentingnya financial tracking

---

## 13. ✅ Scope MVP

**Include:**
- Pencatatan transaksi
- Pocket system
- Kategori
- Hutang sederhana
- Dashboard basic (grafik)

**Exclude:**
- Integrasi bank
- AI recommendation
- Export data

---

## 14. 🏁 Kesimpulan
Aplikasi ini fokus pada **simplicity + clarity** dalam mengelola keuangan pribadi, terutama untuk user dengan income dinamis seperti freelancer, dengan kekuatan utama pada:
- Pemisahan dana (pocket)
- Tracking hutang
- Insight visual yang mudah dipahami