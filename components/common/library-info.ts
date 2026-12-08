export const LIBRARY_INFO = {
  name: 'SMATER-library',
  school: 'SMAK Frateran Maumere',
  description:
    'Perpustakaan digital sekolah untuk menelusuri koleksi, memantau peminjaman, dan menyimpan buku incaran.',
  address: 'Alamat sekolah (isi dari pihak sekolah)',
  phone: '0000-0000-0000',
  email: 'perpustakaan@example.sch.id',
  hours: [
    { days: 'Senin - Jumat', time: '07.30 - 15.00 WITA' },
    { days: 'Sabtu - Minggu', time: 'Tutup' },
  ],
} as const;
