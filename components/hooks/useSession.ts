import { supabase } from '@/lib/supabase/client';
import { Session } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';

export default function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // const initialize = async () => {
    //   const {
    //     data: { session },
    //   } = await supabase.auth.getSession();

    //   setSession(session);
    //   setLoading(false);
    // };

    // initialize();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  return {
    session,
    user: session?.user ?? null,
    userId: session?.user.id ?? null,
    email: session?.user.email ?? null,
    isAuthenticated: !!session,
    loading,
  };
}
