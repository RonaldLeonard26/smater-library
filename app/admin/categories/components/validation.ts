import { z } from 'zod';

export const categoryItemSchema = z
  .object({
    name: z.string().trim().min(1, 'Nama kategori wajib diisi'),
    code: z
      .string()
      .trim()
      .min(2, 'Kode kategori minimal 2 karakter')
      .max(4, 'Kode kategori maksimal 4 karakter')
      .regex(/^[A-Z]+$/, 'Hanya huruf kapital'),
    types: z
      .array(
        z.object({
          id: z.number().optional(),
          name: z.string().trim().min(1, 'Nama jenis wajib diisi'),
          code: z
            .string()
            .trim()
            .regex(/^[A-Z0-9]{2,6}$/, 'Kode 2-6 huruf kapital/angka'),
        }),
      )
      .default([]),
    duration_options: z
      .array(z.coerce.number<number>().int().min(1).max(730))
      .min(1, 'Minimal satu durasi')
      .max(5),
    duration_days: z.coerce
      .number({ message: 'Tambahkan minimal satu durasi' })
      .int()
      .min(1),
    fine_amount: z.coerce.number().int().min(0, 'Denda tidak boleh negatif'),
  })
  .refine((c) => c.duration_options.includes(c.duration_days), {
    message: 'Durasi bawaan harus salah satu dari pilihan durasi',
    path: ['duration_days'],
  });

export const categoriesSchema = z.object({
  categories: z.array(categoryItemSchema).min(1, 'Minimal satu kategori'),
});

export const editCategorySchema = categoryItemSchema;
export type EditCategoryFormInput = z.input<typeof editCategorySchema>;
export type EditCategoryFormOutput = z.output<typeof editCategorySchema>;
