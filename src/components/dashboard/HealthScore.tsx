"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function HealthScore({ score }: { score: number }) {
  // SVG constants
  const size = 160;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 80) return "text-primary";
    if (s >= 50) return "text-yellow-500";
    return "text-destructive";
  };

  return (
    <Card className="flex flex-col items-center justify-center p-6 border-none shadow-sm">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-lg font-semibold text-secondary">Financial Health Score</CardTitle>
      </CardHeader>
      <CardContent className="relative flex items-center justify-center pt-4">
        <svg width={size} height={size} className="rotate-[-90deg]">
          {/* Background Circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-muted/20"
          />
          {/* Progress Circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={`${getColor(score)} transition-all duration-1000 ease-in-out`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold">{score}</span>
          <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Poin</span>
        </div>
      </CardContent>
      <p className="mt-4 text-sm text-muted-foreground text-center">
        {score >= 80 ? "Luar biasa! Keuanganmu sangat sehat." : 
         score >= 50 ? "Bagus, tapi masih ada ruang untuk menabung." : 
         "Ayo mulai atur pengeluaranmu lebih baik lagi."}
      </p>
    </Card>
  );
}