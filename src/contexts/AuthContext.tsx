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
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getSession = async () => {
      setIsLoading(true);
      const { data: { session } } = await supabase.auth.getSession();
  
      if (session) {
        const { data: profile } = await supabase
          .from('customer_profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
  
        const userData: User = {
          id: session.user.id,
          email: session.user.email || '',
          name: profile?.full_name || session.user.email?.split('@')[0] || '',
          role: profile?.role || 'customer',
        };
  
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
      }
      setIsLoading(false);
    };
  
    getSession();
  
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => getSession());
  
    return () => {
      subscription.unsubscribe();
    };
  }, []);
  

  // useEffect(() => {
  //   // Check for saved user in localStorage
  //   const savedUser = localStorage.getItem("user");
  //   if (savedUser) {
  //     setUser(JSON.parse(savedUser));
  //   }
  //   setIsLoading(false);

  //   // Listen for auth state changes from Supabase
  //   const { data: { subscription } } = supabase.auth.onAuthStateChange(
  //     async (event, session) => {
  //       if (session) {
  //         // Fetch user profile including role
  //         const { data: profile } = await supabase
  //           .from('customer_profiles')
  //           .select('*')
  //           .eq('id', session.user.id)
  //           .single();
            
  //         const userData: User = {
  //           id: session.user.id,
  //           email: session.user.email || '',
  //           name: profile?.full_name || session.user.email?.split('@')[0] || '',
  //           role: profile?.role || 'customer'
  //         };
          
  //         localStorage.setItem("user", JSON.stringify(userData));
  //         setUser(userData);
  //       } else {
  //         localStorage.removeItem("user");
  //         setUser(null);
  //       }
  //       setIsLoading(false);
  //     }
  //   );

  //   return () => {
  //     subscription.unsubscribe();
  //   };
  // }, []);

  // Login with Supabase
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

      // Fetch user profile including role
      if (data.user) {
        const { data: profile } = await supabase
          .from('customer_profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();
          
        const userData: User = {
          id: data.user.id,
          email: data.user.email || '',
          name: profile?.full_name || data.user.email?.split('@')[0] || '',
          role: profile?.role || 'customer'
        };
        
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
      }
    } catch (error) {
      console.error("Error logging in:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Register with Supabase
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
      
      // Create user account
      const { error, data } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;

      // Create customer profile with default role "customer"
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
        
        // Set user data
        const userData: User = {
          id: data.user.id,
          email: email,
          name: name,
          role: 'customer'
        };
        
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
      }
    } catch (error) {
      console.error("Error registering:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };
  
  // Logout function
  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      // Clear local storage and state
      localStorage.removeItem("user");
      setUser(null);
    } catch (error) {
      console.error("Error signing out:", error);
      toast({
        title: "Error",
        description: "Failed to sign out. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      isLoading,
      login,
      register,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
