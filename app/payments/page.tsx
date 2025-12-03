"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAllTransactions } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

export default function Transactions() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getAllTransactions();
        setTransactions(data);
      } catch (err: any) {
        setError(err.message || "Gagal memuat data transaksi.");
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []); 

  if (loading) {
    return (
      <div className="min-h-screen p-10 flex justify-center items-center">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Memuat data transaksi...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen p-10 flex justify-center items-center">
        <p className="text-red-600">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-10">
      <h1 className="text-2xl font-bold mb-4">Riwayat Transaksi</h1>

      <Card>
        <CardContent>
          <Table>
            <TableCaption>List Transaksi Penjualan</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">ID</TableHead>
                <TableHead>Transaction Number</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Total</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">{transaction.id}</TableCell>
                  <TableCell>{transaction.transaction_number}</TableCell>
                  <TableCell>{transaction.date}</TableCell>
                  <TableCell>
                    <span
                      className={`px-2 py-1 rounded text-white text-xs ${
                        transaction.status === "lunas" ? "bg-green-600" : "bg-yellow-600"
                      }`}
                    >
                      {transaction.status === "lunas" ? "Lunas" : "Belum Lunas"}
                    </span>
                  </TableCell>
                  <TableCell>{formatCurrency(transaction.grand_total)}</TableCell>
                  <TableCell className="text-right">
                    <Link href={`/payments/${transaction.id}`}>
                      <Button variant={"outline"}>Detail</Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
