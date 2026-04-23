"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Navbar } from "@/components/layout/Navbar";
import { AuthButton } from "@/components/auth/AuthButton";
import { 
  ChevronRight, Shield, Zap, BarChart3, Star, 
  CheckCircle2, XCircle, MousePointer2, Smartphone, 
  HelpCircle, MessageSquare
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30">
      <Navbar user={user} />
      
      <main className="flex-grow">
        {/* 1. Hero Section (The "Hook") */}
        <section className="relative pt-20 pb-24 lg:pt-32 lg:pb-40 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-40">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full"></div>
          </div>

          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm mb-8">
                  <Star className="h-4 w-4 fill-primary" />
                  <span>Asisten Keuangan Pribadi #1 di Indonesia</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-secondary leading-[1.1] mb-6">
                  Berhenti Bertanya Gaji Lari ke Mana. <span className="text-primary italic">Atur Finansial Lebih Rapi dengan AI.</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  CuanPlus membantu Anda mencatat pengeluaran harian otomatis hanya dengan satu kalimat. Pantau budget dan tabungan secara real-time.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  {user ? (
                    <Link href="/dashboard" className="bg-primary hover:bg-primary/90 text-white font-bold py-4 px-10 rounded-full shadow-xl shadow-primary/20 transition-all hover:scale-105 flex items-center gap-2">
                      Ke Dashboard Saya
                      <ChevronRight className="h-5 w-5" />
                    </Link>
                  ) : (
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                      <AuthButton user={null} />
                    </div>
                  )}
                </div>

                {/* 2. Social Proof Singkat */}
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground font-medium">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-4 border-background bg-muted overflow-hidden">
                        <Image src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" width={40} height={40} />
                      </div>
                    ))}
                  </div>
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    Dipercaya oleh 10,000+ pengguna cerdas
                  </span>
                </div>
              </div>

              <div className="flex-1 w-full max-w-[650px] relative">
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 border-[12px] border-white/50 backdrop-blur-sm">
                  {getImage('hero-dashboard') && (
                    <Image 
                      src={getImage('hero-dashboard')!.imageUrl} 
                      alt={getImage('hero-dashboard')!.description} 
                      width={800} 
                      height={600} 
                      className="w-full h-auto object-cover"
                      priority
                      data-ai-hint={getImage('hero-dashboard')!.imageHint}
                    />
                  )}
                </div>
                {/* Floating Element */}
                <div className="absolute -top-6 -right-6 z-20 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce-slow">
                  <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                    <Zap className="h-5 w-5 fill-emerald-600" />
                  </div>
                  <div className="pr-4">
                    <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">AI Insight</div>
                    <div className="text-sm font-bold text-secondary">Tabungan naik 20%!</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. The Problem Section */}
        <section className="py-24 bg-white relative">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Masalah Keuangan yang Sering Kita Alami</h2>
              <p className="text-muted-foreground">Tanpa pencatatan yang baik, masa depan finansial Anda bisa terancam.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Gaji Numpang Lewat", desc: "Baru awal bulan tapi saldo sudah kritis karena pengeluaran tak terkontrol.", icon: XCircle },
                { title: "Lupa Langganan", desc: "Banyak biaya langganan aplikasi yang tetap terdebet padahal sudah jarang dipakai.", icon: XCircle },
                { title: "Mager Catat Manual", desc: "Capek ngetik satu-satu di Excel atau buku, akhirnya malas mencatat sama sekali.", icon: XCircle }
              ].map((item, i) => (
                <div key={i} className="bg-muted/30 p-8 rounded-2xl border border-transparent hover:border-destructive/20 transition-all">
                  <item.icon className="h-10 w-10 text-destructive mb-6" />
                  <h3 className="text-xl font-bold text-secondary mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Solution/Features Section */}
        <section className="py-24 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-8">Solusi Pintar untuk <span className="text-primary">Kebebasan Finansial</span></h2>
                <div className="space-y-8">
                  {[
                    { 
                      title: "Ketik Seperti Chatting", 
                      desc: "Cukup tulis 'Kopi pagi ini 25rb' dan AI akan otomatis mengkategorikan sebagai pengeluaran makanan & minuman.",
                      icon: MessageSquare
                    },
                    { 
                      title: "Skor Kesehatan Finansial", 
                      desc: "Tahu apakah gaya hidupmu sudah sesuai dengan pendapatanmu lewat skor kesehatan instan.",
                      icon: BarChart3
                    },
                    { 
                      title: "Keamanan Data Utama", 
                      desc: "Data pribadi Anda aman dan privat. Kami menggunakan teknologi enkripsi tingkat tinggi.",
                      icon: Shield
                    }
                  ].map((feat, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-bold">
                        <feat.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-secondary mb-2">{feat.title}</h4>
                        <p className="text-muted-foreground">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1">
                <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                  {getImage('solution-ai') && (
                    <Image 
                      src={getImage('solution-ai')!.imageUrl} 
                      alt="Solution AI Personal" 
                      width={600} 
                      height={400} 
                      className="w-full h-auto"
                      data-ai-hint="personal finance"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. How It Works */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-16">Hanya 3 Langkah Menuju Finansial Sehat</h2>
            <div className="grid md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-muted -z-10"></div>
              {[
                { step: "01", title: "Daftar Instan", desc: "Masuk menggunakan Google, tak perlu isi formulir panjang.", icon: MousePointer2 },
                { step: "02", title: "Input via AI", desc: "Tulis pengeluaran atau pemasukanmu kapan saja, di mana saja.", icon: Smartphone },
                { step: "03", title: "Evaluasi & Tumbuh", desc: "Lihat ringkasan mingguan dan perbaiki kebiasaan belanjamu.", icon: BarChart3 }
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl shadow-lg border border-muted relative">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold shadow-lg">
                    {item.step}
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 text-primary">
                    <item.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-secondary mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Pricing Section */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Investasi Kecil untuk Masa Depan</h2>
              <p className="text-muted-foreground">Pilih paket yang paling cocok untuk gaya hidup Anda.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Free */}
              <div className="bg-white p-8 rounded-2xl border border-muted flex flex-col">
                <h3 className="text-lg font-bold text-secondary mb-2">Paket Basic</h3>
                <div className="text-3xl font-bold text-secondary mb-6">Rp 0 <span className="text-sm font-normal text-muted-foreground">/ selamanya</span></div>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> 15 Transaksi AI / bulan</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> Riwayat Transaksi Dasar</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> Grafik Bulanan</li>
                </ul>
                <Button variant="outline" className="w-full rounded-full">Mulai Gratis</Button>
              </div>
              {/* Pro - Highlighted */}
              <div className="bg-white p-8 rounded-2xl border-4 border-primary shadow-2xl shadow-primary/10 flex flex-col relative transform lg:scale-105">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">Pilihan Utama</div>
                <h3 className="text-lg font-bold text-secondary mb-2">Paket Pro</h3>
                <div className="text-3xl font-bold text-secondary mb-6">Rp 29rb <span className="text-sm font-normal text-muted-foreground">/ bulan</span></div>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> Transaksi AI Tanpa Batas</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> Advanced Health Insights</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> Export Data ke Excel/PDF</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> Pengingat Tagihan</li>
                </ul>
                <Button className="w-full bg-primary hover:bg-primary/90 rounded-full font-bold">Daftar Paket Pro</Button>
              </div>
              {/* Family */}
              <div className="bg-white p-8 rounded-2xl border border-muted flex flex-col">
                <h3 className="text-lg font-bold text-secondary mb-2">Paket Keluarga</h3>
                <div className="text-3xl font-bold text-secondary mb-6">Rp 79rb <span className="text-sm font-normal text-muted-foreground">/ bulan</span></div>
                <ul className="space-y-4 mb-8 flex-grow">
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> Semua Fitur Pro</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> 4 Akun Anggota Keluarga</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> Laporan Konsolidasi</li>
                  <li className="flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-primary" /> Konsultasi Finansial Dasar</li>
                </ul>
                <Button variant="outline" className="w-full rounded-full">Pilih Paket Keluarga</Button>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4 flex items-center justify-center gap-3">
                <HelpCircle className="text-primary" /> Pertanyaan Pengguna
              </h2>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {[
                { q: "Apakah saldo bank saya terhubung otomatis?", a: "Untuk alasan keamanan, saat ini CuanPlus fokus pada input manual berbasis AI yang super cepat. Kami tidak mengakses akun bank Anda secara langsung." },
                { q: "Bisakah saya menggunakannya tanpa internet?", a: "Aplikasi membutuhkan koneksi internet untuk memproses input AI Anda dengan cerdas." },
                { q: "Apakah data saya akan dijual ke pihak ketiga?", a: "Sama sekali tidak. Data Anda adalah milik Anda. Kami menjaga privasi pengguna dengan sangat ketat." },
                { q: "Bagaimana jika AI salah mencatat?", a: "Anda selalu dapat mengedit atau menghapus transaksi secara manual melalui daftar riwayat transaksi di dashboard." }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left font-bold text-secondary">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 8. Final CTA */}
        <section className="py-24 bg-secondary text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[100px] rounded-full -mr-48 -mt-48"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Mulai Kendalikan Keuanganmu Hari Ini</h2>
            <p className="text-white/70 text-lg mb-12 max-w-2xl mx-auto">
              Ribuan orang sudah berhasil menabung lebih banyak sejak menggunakan CuanPlus. Kini giliran Anda.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold px-12 py-8 rounded-full text-xl shadow-2xl shadow-primary/30 transition-all hover:scale-105">
                Mulai Gratis Sekarang
              </Button>
            </div>
            <p className="mt-8 text-sm text-white/50">Daftar cepat dengan Google. Batalkan paket kapan saja.</p>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-bold text-white shadow-md">C</div>
              <span className="text-xl font-bold tracking-tight text-secondary">Cuan<span className="text-primary">Plus</span></span>
            </div>
            <div className="flex gap-8 text-sm font-medium text-muted-foreground">
              <Link href="#" className="hover:text-primary">Tentang Kami</Link>
              <Link href="#" className="hover:text-primary">Syarat & Ketentuan</Link>
              <Link href="#" className="hover:text-primary">Privasi</Link>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-muted">
            <p className="text-muted-foreground text-xs">© {new Date().getFullYear()} CuanPlus. Dibuat untuk masa depan finansial Anda yang lebih cerah.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
