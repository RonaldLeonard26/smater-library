import {
  ArrowDownLeft,
  ArrowUpRight,
  BookOpenText,
  BookUp2,
  ClipboardCheck,
  GraduationCap,
  History,
  LayoutGrid,
  Settings,
  Tag,
} from 'lucide-react';

export const SIDEBAR_ADMIN = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    href: '/admin/dashboard',
    icon: LayoutGrid,
    dsc: 'Pantau performa koleksi buku, tren peminjaman, dan permintaan peserta didik.',
  },
  {
    key: 'books',
    label: 'Data Buku',
    href: '/admin/books',
    icon: BookOpenText,
    dsc: 'Kelola data buku perpustakaan',
  },
  {
    key: 'loans',
    label: 'Transaksi',
    icon: BookUp2,
    dsc: 'Kelola transaksi peminjaman dan pengembalian buku',
    children: [
      {
        key: 'loans',
        label: 'Peminjaman',
        href: '/admin/transactions/borrow',
        icon: ArrowUpRight,
        dsc: 'Kelola transaksi peminjaman buku',
      },
      {
        key: 'returns',
        label: 'Pengembalian',
        href: '/admin/transactions/return',
        icon: ArrowDownLeft,
        dsc: 'Kelola transaksi pengembalian buku',
      },
      {
        key: 'history',
        label: 'Riwayat',
        href: '/admin/transactions/history',
        icon: History,
        dsc: 'Pantau riwayat transaksi peminjaman dan pengembalian buku',
      },
    ],
  },

  {
    key: 'categories',
    label: 'Kategori',
    href: '/admin/categories',
    icon: Tag,
    dsc: 'Kelola data kategori perpustakaan',
  },

  {
    key: 'students',
    label: 'Peserta Didik',
    href: '/admin/students',
    icon: GraduationCap,
    dsc: 'Kelola data peserta didik, edit dan hapus data peserta didik',
  },
  {
    key: 'settings',
    label: 'Pengaturan',
    href: '/admin/settings',
    icon: Settings,
    dsc: 'Kelola profil, kata sandi, dan tampilan di halaman publik.',
  },
  {
    key: 'attendance',
    label: 'Absensi',
    href: '/attendance',
    icon: ClipboardCheck,
  },
];
