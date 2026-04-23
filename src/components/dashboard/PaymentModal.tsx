
"use client";

import { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CreditCard, Loader2, CheckCircle2, QrCode } from "lucide-react";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: {
    name: string;
    price: string;
  } | null;
  userId: string;
}

export function PaymentModal({ isOpen, onClose, plan, userId }: PaymentModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'info' | 'success'>('info');
  const { toast } = useToast();

  const handleConfirmPayment = async () => {
    if (!plan || !userId) return;
    
    setIsProcessing(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const userRef = doc(db, "users", userId);
      await updateDoc(userRef, {
        planType: plan.name,
        isPremium: true,
        aiUsageCount: 0,
        updatedAt: serverTimestamp()
      });

      setStep('success');
      toast({
        title: "Pembayaran Berhasil!",
        description: `Selamat! Anda kini adalah pengguna ${plan.name}.`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Gagal memproses",
        description: "Terjadi kesalahan saat memperbarui akun Anda.",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFinish = () => {
    setStep('info');
    onClose();
  };

  if (!plan) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        {step === 'info' ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                <QrCode className="text-primary" />
                Bayar dengan GoPay
              </DialogTitle>
              <DialogDescription>
                Simulasi pembayaran untuk paket <strong>{plan.name}</strong>.
              </DialogDescription>
            </DialogHeader>
            
            <div className="py-8 flex flex-col items-center justify-center space-y-4">
              <div className="bg-muted p-8 rounded-2xl border-2 border-dashed border-primary/20">
                <div className="w-48 h-48 bg-white flex items-center justify-center rounded-xl shadow-inner">
                  <QrCode className="h-32 w-32 text-secondary opacity-20" />
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Total Tagihan:</div>
                <div className="text-3xl font-bold text-secondary">{plan.price}</div>
              </div>
            </div>

            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={onClose} 
                disabled={isProcessing}
                className="w-full"
              >
                Batal
              </Button>
              <Button 
                onClick={handleConfirmPayment} 
                disabled={isProcessing}
                className="w-full bg-primary hover:bg-primary/90 text-white font-bold"
              >
                {isProcessing ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <CreditCard className="h-4 w-4 mr-2" />
                )}
                Konfirmasi Bayar
              </Button>
            </DialogFooter>
          </>
        ) : (
          <div className="py-12 flex flex-col items-center text-center space-y-6">
            <div className="bg-primary/10 p-6 rounded-full animate-bounce">
              <CheckCircle2 className="h-16 w-16 text-primary" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-secondary">Pembayaran Sukses!</h2>
              <p className="text-muted-foreground">Akun Anda telah ditingkatkan ke {plan.name}.</p>
            </div>
            <Button onClick={handleFinish} className="w-full bg-primary text-white font-bold">
              Kembali ke Dashboard
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
