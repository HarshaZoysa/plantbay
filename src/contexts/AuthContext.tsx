import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { toast } from "@/hooks/use-toast";

type User = {
  id: string;
  email: string;
  name: string;
  role: "admin" | "customer";
};

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUserProfile = async (userId: string) => {
    const { data: profile } = await supabase
      .from('customer_profiles')
      .select('*')
      .eq('id', userId)
      .single();

    return profile;
  };

  const updateUserState = async (session: any) => {
    if (session?.user) {
      try {
        const profile = await fetchUserProfile(session.user.id);
        const userData: User = {
          id: session.user.id,
          email: session.user.email || '',
          name: profile?.full_name || session.user.email?.split('@')[0] || '',
          role: profile?.role || 'customer',
        };
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
      } catch (error) {
        console.error("Error updating user state:", error);
        // Don't clear the user state if there's an error fetching the profile
        // This prevents unnecessary logouts
      }
    } else {
      setUser(null);
      localStorage.removeItem("user");
    }
    setIsLoading(false);
  };

  useEffect(() => {
    // Initial session check
    const initializeAuth = async () => {
      try {
        // First check localStorage for cached user
        const cachedUser = localStorage.getItem("user");
        if (cachedUser) {
          const userData = JSON.parse(cachedUser);
          setUser(userData);
        }

        // Then verify with Supabase
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          await updateUserState(session);
        } else if (!cachedUser) {
          setUser(null);
        }
      } catch (error) {
        console.error("Error initializing auth:", error);
        // Don't clear the user state on error
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log("Auth state changed:", event, session);
        if (event === 'SIGNED_OUT') {
          setUser(null);
          localStorage.removeItem("user");
        } else if (session) {
          await updateUserState(session);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    
    try {
      if (!isSupabaseConfigured()) {
        toast({
          title: "Configuration Error",
          description: "Supabase is not properly configured. Please check your environment variables.",
          variant: "destructive",
        });
        throw new Error("Supabase not configured");
      }

      const { error, data } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.session) {
        await updateUserState(data.session);
      }
    } catch (error: any) {
      console.error("Error logging in:", error);
      toast({
        title: "Login Failed",
        description: error.message || "Failed to log in. Please try again.",
        variant: "destructive",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    
    try {
      if (!isSupabaseConfigured()) {
        toast({
          title: "Configuration Error",
          description: "Supabase is not properly configured. Please check your environment variables.",
          variant: "destructive",
        });
        throw new Error("Supabase not configured");
      }
      
      const { error, data } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        const { error: profileError } = await supabase
          .from('customer_profiles')
          .insert([
            {
              id: data.user.id,
              full_name: name,
              role: 'customer'
            }
          ]);

        if (profileError) throw profileError;
        
        if (data.session) {
          await updateUserState(data.session);
        }
      }
    } catch (error: any) {
      console.error("Error registering:", error);
      toast({
        title: "Registration Failed",
        description: error.message || "Failed to register. Please try again.",
        variant: "destructive",
      });
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      setUser(null);
      localStorage.removeItem("user");
    } catch (error: any) {
      console.error("Error logging out:", error);
      toast({
        title: "Logout Failed",
        description: error.message || "Failed to log out. Please try again.",
        variant: "destructive",
      });
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
