import { useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import { useProfileStore } from '@/store/profileStore';

type AuthState = {
  session: Session | null;
  user: User | null;
  loading: boolean;
};

let listeners = new Set<(state: AuthState) => void>();
let currentState: AuthState = { session: null, user: null, loading: true };
let lastHydratedUserId: string | null = null;

function setState(next: AuthState) {
  currentState = next;
  listeners.forEach((l) => l(next));

  const userId = next.user?.id ?? null;
  if (userId && userId !== lastHydratedUserId) {
    lastHydratedUserId = userId;
    useProfileStore.getState().hydrateFromSupabase(userId, next.user?.email ?? null);
  } else if (!userId && lastHydratedUserId) {
    lastHydratedUserId = null;
    useProfileStore.getState().clearOnSignOut();
  }
}

let initialized = false;
function ensureInitialized() {
  if (initialized) return;
  initialized = true;

  supabase.auth.getSession().then(({ data }) => {
    setState({ session: data.session, user: data.session?.user ?? null, loading: false });
  });

  supabase.auth.onAuthStateChange((_event, session) => {
    setState({ session, user: session?.user ?? null, loading: false });
  });
}

export function useAuth(): AuthState {
  const [state, setLocalState] = useState<AuthState>(currentState);

  useEffect(() => {
    ensureInitialized();
    listeners.add(setLocalState);
    setLocalState(currentState);
    return () => {
      listeners.delete(setLocalState);
    };
  }, []);

  return state;
}

export async function signInWithEmail(email: string, password: string) {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function signUpWithEmail(email: string, password: string) {
  const { error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}
