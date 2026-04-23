"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatIDR } from "@/lib/utils";
import { Inbox, ArrowDownRight, ArrowUpRight } from "lucide-react";

interface Transaction {
  id: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  note: string;
  timestamp: any;
}

export function TransactionList({ transactions }: { transactions: Transaction[] }) {
  if (transactions.length === 0) {
    return (
      <Card className="border-none shadow-sm">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="bg-muted rounded-full p-4 mb-4">
            <Inbox className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-secondary">Belum ada transaksi</h3>
          <p className="text-sm text-muted-foreground text-center max-w-[250px] mt-1">
            Gunakan AI Smart Input untuk mulai mencatat keuanganmu.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-none shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-secondary">Riwayat Transaksi</CardTitle>
      </CardHeader>
      <CardContent className="p-0 sm:p-6 sm:pt-0">
        <Table>
          <TableHeader className="hidden sm:table-header-group">
            <TableRow>
              <TableHead>Catatan</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead>Tipe</TableHead>
              <TableHead className="text-right">Jumlah</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {transactions.map((tx) => (
              <TableRow key={tx.id}>
                <TableCell className="font-medium">
                  <div className="flex flex-col">
                    <span>{tx.note}</span>
                    <span className="text-xs text-muted-foreground sm:hidden">
                      {tx.category} • {tx.type === 'income' ? 'Masuk' : 'Keluar'}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge variant="outline" className="font-normal capitalize">{tx.category}</Badge>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  {tx.type === 'income' ? (
                    <div className="flex items-center text-primary text-xs font-semibold uppercase">
                      <ArrowUpRight className="h-3 w-3 mr-1" /> Masuk
                    </div>
                  ) : (
                    <div className="flex items-center text-destructive text-xs font-semibold uppercase">
                      <ArrowDownRight className="h-3 w-3 mr-1" /> Keluar
                    </div>
                  )}
                </TableCell>
                <TableCell className={`text-right font-bold ${tx.type === 'income' ? 'text-primary' : 'text-destructive'}`}>
                  {tx.type === 'income' ? '+' : '-'} {formatIDR(tx.amount)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}