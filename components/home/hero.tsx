'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const textItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO },
  },
};

export default function Hero() {
  return (
    <section className="flex min-h-[calc(100vh-8rem)]  w-full items-center bg-linear-to-b from-background to-teal-50 py-6 lg:py-12">
      <div className="container mx-auto grid grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2">
        {/* text kiri stagger */}
        <motion.div
          variants={textContainerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4 text-left"
        >
          <motion.span
            variants={textItemVariants}
            className="inline-block rounded-full bg-accent px-4 py-1.5 text-sm font-bold tracking-wide text-primary"
          >
            PERPUSTAKAAN DIGITAL
          </motion.span>

          <motion.h1
            variants={textItemVariants}
            className="text-3xl font-light leading-tight tracking-tight text-slate-700 sm:text-5xl lg:text-6xl"
          >
            SMAK FRATERAN <br className="hidden sm:inline" />
            <span className="font-semibold text-primary">MAUMERE</span>
          </motion.h1>

          <motion.p
            variants={textItemVariants}
            className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            Telusuri koleksi buku perpustakaan, pantau peminjamanmu, dan simpan
            buku incaran dalam satu tempat.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3, ease: EASE_OUT_EXPO }}
          className="relative aspect-4/3 w-full overflow-hidden rounded-3xl border-2 border-slate-50 shadow-lg"
        >
          <Image
            src="/images/library-cover.svg"
            alt="Perpustakaan SMAK Frateran Maumere"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </motion.div>
      </div>
    </section>
  );
}
