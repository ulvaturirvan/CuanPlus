
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Loader2, Send, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { processTransactionInput } from "@/ai/flows/process-transaction-input";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment } from "firebase/firestore";

interface AISmartInputProps {
  userId: string;
  onTransactionAdded: () => void;
  planType: string;
  usageCount: number;
}

export function AISmartInput({ userId, onTransactionAdded, planType, usageCount }: AISmartInputProps) {
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const AI_LIMIT = 15;
  const isOverLimit = planType === 'Basic' && usageCount >= AI_LIMIT;

  const handleProcess = async () => {
    if (!input.trim() || isOverLimit) return;

    setIsProcessing(true);
    try {
      const result = await processTransactionInput(input);
      
      // Save Transaction
      await addDoc(collection(db, "transactions"), {
        userId,
        ...result,
        timestamp: serverTimestamp(),
      });

      // Update AI usage if basic
      if (planType === 'Basic') {
        const userRef = doc(db, "users", userId);
        await updateDoc(userRef, {
          aiUsageCount: increment(1)
        });
      }

      toast({
        title: "Transaksi Tercatat!",
        description: `${result.type === 'income' ? 'Pemasukan' : 'Pengeluaran'} senilai Rp ${result.amount.toLocaleString()} berhasil disimpan.`,
      });
      
      setInput("");
      onTransactionAdded();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Gagal memproses",
        description: "Maaf, asisten AI gagal memahami inputmu. Coba format lain (misal: 'Beli kopi 20rb').",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="border-none shadow-sm overflow-hidden">
      <CardHeader className="bg-secondary text-white pb-6 relative">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <CardTitle>AI Smart Input</CardTitle>
        </div>
        <CardDescription className="text-white/70">
          Tulis transaksimu secara alami, biar AI yang mencatatnya.
        </CardDescription>
        {planType === 'Basic' && (
          <div className="absolute top-4 right-4 text-[10px] font-bold bg-primary/20 text-primary px-2 py-1 rounded">
            KUOTA AI: {usageCount}/{AI_LIMIT}
          </div>
        )}
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <Textarea
            placeholder={isOverLimit ? "Limit AI tercapai. Upgrade ke Pro untuk akses tak terbatas." : "Contoh: Makan siang 50rb, Gaji bulanan 10jt..."}
            className="min-h-[100px] bg-muted/50 border-none focus-visible:ring-1 resize-none disabled:opacity-50"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isOverLimit}
          />
          
          {isOverLimit ? (
            <div className="flex flex-col gap-3">
              <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg flex items-start gap-2">
                <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <p>Anda telah menggunakan seluruh kuota AI bulan ini ({AI_LIMIT}/{AI_LIMIT}). Silakan upgrade ke paket Pro.</p>
              </div>
              <Button className="w-full bg-secondary text-white gap-2 font-semibold h-12">
                Pilih Paket Pro Sekarang
              </Button>
            </div>
          ) : (
            <Button 
              onClick={handleProcess} 
              disabled={isProcessing || !input.trim()}
              className="w-full bg-primary hover:bg-primary/90 text-white gap-2 font-semibold h-12"
            >
              {isProcessing ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5" />
              )}
              Proses dengan AI
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
