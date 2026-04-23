"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, User } from "firebase/auth";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Navbar } from "@/components/layout/Navbar";
import { StatCards } from "@/components/dashboard/StatCards";
import { AISmartInput } from "@/components/dashboard/AISmartInput";
import { HealthScore } from "@/components/dashboard/HealthScore";
import { TransactionList } from "@/components/dashboard/TransactionList";
import { Loader2 } from "lucide-react";
import ErrorBoundary from "@/components/common/ErrorBoundary";

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (!u) {
        router.push("/");
      } else {
        setUser(u);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    if (!user) return;

    try {
      const q = query(
        collection(db, "transactions"),
        where("userId", "==", user.uid),
        orderBy("timestamp", "desc")
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const txs = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setTransactions(txs);
      });

      return () => unsubscribe();
    } catch (error) {
      console.error("Firebase fetch error:", error);
    }
  }, [user]);

  const stats = transactions.reduce((acc, tx) => {
    if (tx.type === 'income') acc.income += tx.amount;
    else acc.expense += tx.amount;
    return acc;
  }, { income: 0, expense: 0 });

  const totalBalance = stats.income - stats.expense;
  
  // Simplified Health Score calculation
  // 100 base, subtract 1 for every 1% of income spent. If spent > income, score drops.
  const expenseRatio = stats.income > 0 ? (stats.expense / stats.income) * 100 : (stats.expense > 0 ? 100 : 0);
  let healthScore = Math.max(0, Math.min(100, 100 - (expenseRatio * 0.8)));
  if (stats.income === 0 && stats.expense === 0) healthScore = 50; // Initial state

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background">
        <Navbar user={user} />
        
        <main className="container mx-auto px-4 py-8">
          <div className="flex flex-col gap-8">
            {/* Greeting */}
            <div>
              <h1 className="text-3xl font-bold text-secondary">Selamat Datang, {user.displayName?.split(' ')[0]}!</h1>
              <p className="text-muted-foreground">Mari tinjau kondisi keuangan Anda hari ini.</p>
            </div>

            {/* Stats Overview */}
            <StatCards balance={totalBalance} income={stats.income} expense={stats.expense} />

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column: AI Input & List */}
              <div className="lg:col-span-2 flex flex-col gap-8">
                <AISmartInput userId={user.uid} onTransactionAdded={() => {}} />
                <TransactionList transactions={transactions} />
              </div>

              {/* Right Column: Health Score */}
              <div className="flex flex-col gap-8">
                <HealthScore score={Math.round(healthScore)} />
                
                {/* Quick Tips */}
                <div className="p-6 rounded-2xl bg-primary/10 border border-primary/20">
                  <h3 className="font-bold text-primary mb-2">💡 Tips Keuangan</h3>
                  <p className="text-sm text-secondary leading-relaxed">
                    Terapkan metode 50/30/20. Gunakan 50% untuk kebutuhan, 30% keinginan, dan 20% untuk tabungan/investasi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
}