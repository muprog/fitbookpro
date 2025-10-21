import { supabase } from './supabaseClient';

export async function getUserRole() {
  try {
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      console.error('User not authenticated:', authError);
      return null;
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    if (profileError) {
      console.error('Failed to fetch user role:', profileError);
      return null;
    }

    return profile.role; // 'free', 'pro', 'premium', or 'elite'
  } catch (err) {
    console.error('Unexpected error fetching role:', err);
    return null;
  }
}
