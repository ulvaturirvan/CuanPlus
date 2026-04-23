
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, User } from "firebase/auth";
import { collection, query, where, orderBy, onSnapshot, doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { Navbar } from "@/components/layout/Navbar";
import { StatCards } from "@/components/dashboard/StatCards";
import { AISmartInput } from "@/components/dashboard/AISmartInput";
import { HealthScore } from "@/components/dashboard/HealthScore";
import { TransactionList } from "@/components/dashboard/TransactionList";
import { UpgradeNudge } from "@/components/dashboard/UpgradeNudge";
import { PaymentModal } from "@/components/dashboard/PaymentModal";
import { Loader2, Plus, Users, Download, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import ErrorBoundary from "@/components/common/ErrorBoundary";

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      if (!u) {
        router.push("/");
      } else {
        setUser(u);
        // Ensure profile exists
        const userRef = doc(db, "users", u.uid);
        const userSnap = await getDoc(userRef);
        
        if (!userSnap.exists()) {
          const newProfile = {
            id: u.uid,
            name: u.displayName || "User",
            email: u.email,
            planType: "Basic",
            aiUsageCount: 0,
            isPremium: false,
            createdAt: new Date().toISOString()
          };
          await setDoc(userRef, newProfile);
          setProfile(newProfile);
        } else {
          // Real-time listener for profile
          const unsubProfile = onSnapshot(userRef, (snap) => {
            setProfile(snap.data());
          });
          return () => unsubProfile();
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    if (!user) return;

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
  }, [user]);

  const stats = transactions.reduce((acc, tx) => {
    if (tx.type === 'income') acc.income += tx.amount;
    else acc.expense += tx.amount;
    return acc;
  }, { income: 0, expense: 0 });

  const totalBalance = stats.income - stats.expense;
  
  const expenseRatio = stats.income > 0 ? (stats.expense / stats.income) * 100 : (stats.expense > 0 ? 100 : 0);
  let healthScore = Math.max(0, Math.min(100, 100 - (expenseRatio * 0.8)));
  if (stats.income === 0 && stats.expense === 0) healthScore = 50;

  const handleOpenUpgrade = () => {
    setSelectedPlan({ name: 'Pro', price: 'Rp 29rb' });
    setIsPaymentModalOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !profile) return null;

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background pb-20">
        <Navbar user={user} />
        
        <main className="container mx-auto px-4 py-8">
          <div className="flex flex-col gap-6">
            
            {/* Header with Plan Info */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-secondary">Halo, {user.displayName?.split(' ')[0]}!</h1>
                <p className="text-muted-foreground">Status Akun: <span className="font-bold text-primary">{profile.planType}</span></p>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2 rounded-full font-bold">
                  <Download className="h-4 w-4" /> Export
                </Button>
                {profile.isPremium && (
                  <Button className="bg-secondary text-white gap-2 rounded-full font-bold">
                    <Plus className="h-4 w-4" /> Transaksi Baru
                  </Button>
                )}
              </div>
            </div>

            {/* Upgrade Nudge for Basic */}
            {profile.planType === 'Basic' && (
              <UpgradeNudge 
                usage={profile.aiUsageCount || 0} 
                limit={15} 
                onUpgrade={handleOpenUpgrade} 
              />
            )}

            {/* Stats Overview */}
            <StatCards balance={totalBalance} income={stats.income} expense={stats.expense} />

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column */}
              <div className="lg:col-span-2 flex flex-col gap-8">
                <AISmartInput 
                  userId={user.uid} 
                  onTransactionAdded={() => {}} 
                  planType={profile.planType} 
                  usageCount={profile.aiUsageCount || 0}
                />
                
                {/* Family Management (Keluarga Only) */}
                {profile.planType === 'Keluarga' && (
                  <div className="p-6 rounded-2xl bg-white border border-muted shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Users className="text-primary h-5 w-5" />
                        <h3 className="font-bold text-secondary">Kelola Anggota Keluarga</h3>
                      </div>
                      <Button size="sm" variant="ghost" className="text-primary">Atur Akun</Button>
                    </div>
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-muted" />
                      ))}
                      <div className="w-10 h-10 rounded-full border-2 border-white bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">+1</div>
                    </div>
                  </div>
                )}

                <TransactionList transactions={transactions} />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-8">
                <HealthScore score={Math.round(healthScore)} />
                
                {/* Premium Insights Gating */}
                {!profile.isPremium ? (
                  <div className="p-8 rounded-2xl bg-secondary text-white relative overflow-hidden">
                    <ShieldAlert className="absolute top-[-10px] right-[-10px] w-24 h-24 opacity-10" />
                    <h3 className="text-lg font-bold mb-2">Buka Laporan Premium</h3>
                    <p className="text-sm text-white/70 mb-6 leading-relaxed">
                      Dapatkan analisis mendalam tentang gaya belanja Anda dan tips menabung khusus dari pakar finansial.
                    </p>
                    <Button 
                      onClick={handleOpenUpgrade}
                      className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-full"
                    >
                      Buka Sekarang
                    </Button>
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl bg-white border border-muted shadow-sm">
                    <h3 className="font-bold text-secondary mb-4 flex items-center gap-2">
                      <Download className="h-5 w-5 text-primary" />
                      Laporan Premium Ready
                    </h3>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start text-sm">Download Laporan (.PDF)</Button>
                      <Button variant="outline" className="w-full justify-start text-sm">Download Excel (.XLSX)</Button>
                    </div>
                  </div>
                )}
                
                <div className="p-6 rounded-2xl bg-primary/10 border border-primary/20">
                  <h3 className="font-bold text-primary mb-2 text-sm">💡 Tips Hari Ini</h3>
                  <p className="text-xs text-secondary leading-relaxed">
                    {profile.planType === 'Basic' 
                      ? "Ingat, kuota AI Anda terbatas. Upgrade ke Pro untuk mencatat setiap transaksi tanpa hambatan."
                      : "Gunakan fitur Export untuk berbagi laporan bulanan dengan pasangan atau perencana keuangan Anda."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
        
        <PaymentModal 
          isOpen={isPaymentModalOpen} 
          onClose={() => setIsPaymentModalOpen(false)}
          plan={selectedPlan}
          userId={user.uid}
        />
      </div>
    </ErrorBoundary>
  );
}
