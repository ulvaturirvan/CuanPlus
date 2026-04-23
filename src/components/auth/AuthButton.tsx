"use client";

import { useState } from "react";
import { signInWithPopup, signOut, User } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { LogIn, LogOut, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export function AuthButton({ user }: { user: User | null }) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleLogin = async () => {
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      router.push("/dashboard");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Gagal Login",
        description: error.message || "Terjadi kesalahan saat mencoba masuk.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      router.push("/");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Gagal Logout",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <Button variant="ghost" onClick={handleLogout} disabled={loading} className="gap-2">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
        Logout
      </Button>
    );
  }

  return (
    <Button onClick={handleLogin} disabled={loading} className="gap-2 bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-6 rounded-full shadow-lg transition-all hover:scale-105">
      {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <LogIn className="h-5 w-5" />}
      Login with Google
    </Button>
  );
}