import { FaInstagram, FaTiktok } from 'react-icons/fa';

export const LIBRARY_INFO = {
  name: 'SMATER-library',
  school: 'SMAK Frateran Maumere',
  description:
    'Perpustakaan digital sekolah untuk menelusuri koleksi, memantau peminjaman, dan menyimpan buku incaran.',
  address:
    'Jl.Kimang Buleng No.03 Maumere Flores NTT 86113, Nusa Tenggara Timur Indonesia',

  email: 'perpustakaan@smatermof.sch.id',
} as const;

export const SOCIAL_ITEMS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/@smakfrateranmaumere',
    icon: <FaInstagram size={14} />,
    info: ' @smakfrateranmaumere',
  },
  {
    label: 'Tiktok',
    href: 'https://tiktok.com/@smakfrateranmaumere',
    icon: <FaTiktok size={14} />,
    info: '@smakfrateranmaumere',
  },
];
