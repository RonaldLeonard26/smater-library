import {
  StudentLoginForm,
  StudentRegisterForm,
} from '@/app/auth/components/validation/student-validation';
import { supabase } from '@/lib/supabase/client';

export const authStudentService = {
  async register(payload: StudentRegisterForm) {
    const { data, error } = await supabase.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: {
          full_name: payload.fullName,
          nisn: payload.nisn,
          nis: payload.nis,
        },
      },
    });

    if (error) {
      if (error.message.includes('Database error')) {
        throw new Error(
          'NIS/NISN sudah terdaftar. Hubungi admin perpustakaan.',
        );
      }
      if (error.message.toLowerCase().includes('already registered')) {
        throw new Error('Email sudah terdaftar.');
      }
      throw new Error(error.message);
    }
    return data;
  },
};
