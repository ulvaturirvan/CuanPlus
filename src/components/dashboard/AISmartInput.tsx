"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Loader2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { processTransactionInput } from "@/ai/flows/process-transaction-input";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export function AISmartInput({ userId, onTransactionAdded }: { userId: string, onTransactionAdded: () => void }) {
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleProcess = async () => {
    if (!input.trim()) return;

    setIsProcessing(true);
    try {
      const result = await processTransactionInput(input);
      
      // Save to Firestore
      await addDoc(collection(db, "transactions"), {
        userId,
        ...result,
        timestamp: serverTimestamp(),
      });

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
      <CardHeader className="bg-secondary text-white pb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <CardTitle>AI Smart Input</CardTitle>
        </div>
        <CardDescription className="text-white/70">
          Tulis transaksimu secara alami, biar AI yang mencatatnya.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <Textarea
            placeholder="Contoh: Makan siang 50rb, Gaji bulanan 10jt..."
            className="min-h-[100px] bg-muted/50 border-none focus-visible:ring-1 resize-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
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
        </div>
      </CardContent>
    </Card>
  );
}