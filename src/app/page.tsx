"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Navbar } from "@/components/layout/Navbar";
import { AuthButton } from "@/components/auth/AuthButton";
import { ChevronRight, Shield, Zap, BarChart3, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-finance');

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30">
      <Navbar user={user} />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-16 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full"></div>
          </div>

          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 animate-fade-in">
                  <Star className="h-4 w-4 fill-primary" />
                  <span>Solusi Keuangan UMKM #1 di Indonesia</span>
                </div>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-secondary leading-[1.1] mb-6">
                  Atur Keuangan Jadi Lebih Berarti dengan <span className="text-primary italic">CuanPlus.</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Pantau pengeluaran, rencanakan tabungan, dan tingkatkan kesehatan finansial Anda dengan asisten AI cerdas yang didesain khusus untuk efisiensi maksimal.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  {user ? (
                    <Link href="/dashboard" className="bg-primary hover:bg-primary/90 text-white font-bold py-4 px-10 rounded-full shadow-xl transition-all hover:scale-105 flex items-center gap-2">
                      Ke Dashboard Saya
                      <ChevronRight className="h-5 w-5" />
                    </Link>
                  ) : (
                    <AuthButton user={null} />
                  )}
                  <button className="text-secondary font-semibold py-4 px-10 border-2 border-secondary/10 hover:bg-secondary/5 rounded-full transition-all">
                    Lihat Fitur Lengkap
                  </button>
                </div>
                <div className="mt-10 flex items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground font-medium">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted"></div>
                    ))}
                  </div>
                  <span>Dipercaya oleh 10,000+ pengguna setiap hari</span>
                </div>
              </div>

              <div className="flex-1 w-full max-w-[600px] relative">
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 border-8 border-white">
                  {heroImage && (
                    <Image 
                      src={heroImage.imageUrl} 
                      alt={heroImage.description} 
                      width={600} 
                      height={400} 
                      className="w-full h-auto object-cover"
                      priority
                      data-ai-hint={heroImage.imageHint}
                    />
                  )}
                </div>
                <div className="absolute -bottom-6 -right-6 z-20 bg-white p-6 rounded-xl shadow-xl flex items-center gap-4 animate-bounce-slow">
                  <div className="bg-primary/20 p-3 rounded-lg text-primary">
                    <Zap className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-muted-foreground uppercase">Income Growth</div>
                    <div className="text-xl font-bold text-secondary">+24.5%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Preview */}
        <section className="py-24 bg-white/50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  icon: Zap, 
                  title: "Input Cepat AI", 
                  desc: "Cukup ketik kalimat natural, AI akan otomatis mengkategorikan pengeluaran Anda." 
                },
                { 
                  icon: BarChart3, 
                  title: "Analisis Kesehatan", 
                  desc: "Dapatkan skor kesehatan finansial real-time berdasarkan pola transaksi Anda." 
                },
                { 
                  icon: Shield, 
                  title: "Keamanan Level Bank", 
                  desc: "Data Anda aman di ekosistem Firebase dengan enkripsi tingkat lanjut." 
                }
              ].map((f, i) => (
                <div key={i} className="p-8 rounded-2xl border border-secondary/5 bg-white hover:border-primary/20 transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-6 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-secondary mb-3">{f.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center font-bold text-white text-xs">C</div>
            <span className="font-bold text-secondary">CuanPlus</span>
          </div>
          <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} CuanPlus. Dibuat dengan cinta untuk finansial yang lebih sehat.</p>
        </div>
      </footer>
    </div>
  );
}