
"use client";

import { Sparkles, ArrowUpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface UpgradeNudgeProps {
  usage: number;
  limit: number;
  onUpgrade: () => void;
}

export function UpgradeNudge({ usage, limit, onUpgrade }: UpgradeNudgeProps) {
  const percentage = Math.min(100, (usage / limit) * 100);
  const isCloseToLimit = usage >= limit - 5;

  if (usage === 0) return null;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-primary/20 mb-8 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles className="h-24 w-24 text-primary" />
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        <div className="flex-1 space-y-2">
          <h3 className="text-lg font-bold text-secondary flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Optimalkan Pencatatanmu
          </h3>
          <p className="text-sm text-muted-foreground">
            Kamu sudah menggunakan <span className="font-bold text-secondary">{usage}</span> dari <span className="font-bold text-secondary">{limit}</span> kuota AI bulan ini.
          </p>
          <Progress value={percentage} className="h-2" />
        </div>
        
        <Button 
          onClick={onUpgrade}
          className="bg-primary hover:bg-primary/90 text-white font-bold px-6 py-2 rounded-full flex items-center gap-2 transition-all hover:scale-105"
        >
          <ArrowUpCircle className="h-4 w-4" />
          Upgrade ke Pro
        </Button>
      </div>
    </div>
  );
}
