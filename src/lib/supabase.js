// Mock Supabase client for demo purposes
export const supabase = {
  auth: {
    getSession: () => Promise.resolve({ data: { session: null } }),
    onAuthStateChange: () => ({ 
      data: { 
        subscription: { 
          unsubscribe: () => {} 
        } 
      } 
    }),
    signUp: (credentials) => Promise.resolve({ data: null, error: null }),
    signInWithPassword: (credentials) => Promise.resolve({ data: null, error: null }),
    signOut: () => Promise.resolve({ error: null })
  }
}