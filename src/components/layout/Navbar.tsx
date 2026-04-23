"use client";

import Link from "next/link";
import { AuthButton } from "@/components/auth/AuthButton";
import { User } from "firebase/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar({ user }: { user: User | null }) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white shadow-md">C</div>
          <span className="text-xl font-bold tracking-tight text-secondary">Cuan<span className="text-primary">Plus</span></span>
        </Link>
        
        <div className="flex items-center gap-4">
          {user && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-muted rounded-full">
              <Avatar className="h-6 w-6">
                <AvatarImage src={user.photoURL || ""} />
                <AvatarFallback>{user.displayName?.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{user.displayName}</span>
            </div>
          )}
          <AuthButton user={user} />
        </div>
      </div>
    </nav>
  );
}