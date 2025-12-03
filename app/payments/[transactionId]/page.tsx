"use client";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { createPayment, getTransactionPayments } from "@/lib/api";
import { PaymentRequest, TransactionWithPayments } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { use, useEffect, useState } from "react";

export default function PaymentPage({ params }: { params: Promise<{ transactionId: string }> }) {
  const { transactionId } = use(params);

  const [transaction, setTransaction] = useState<TransactionWithPayments | null>(null);
  const [totalPaid, setTotalPaid] = useState<number>(0);
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoadingSubmit, setIsLoadingSubmit] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true); 
  const [error, setError] = useState<string | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<string>('');

  const fetchTransactionData = async () => {
    setIsLoadingData(true);
    setError(null);
    try {
      const response = await getTransactionPayments(transactionId);
      setTransaction(response.data.transaction);
      setTotalPaid(Number(response.data.total_paid));
    } catch (err: any) {
      setError(err.message || 'Gagal memuat data transaksi.');
    } finally {
      setIsLoadingData(false);
    }
  };

  useEffect(() => {
    if (transactionId) {
      fetchTransactionData();
    }
  }, [transactionId]); 

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const amount = Number((e.currentTarget.elements.namedItem('amount') as HTMLInputElement).value);
    const method = selectedMethod;
    const note = (e.currentTarget.elements.namedItem('note') as HTMLInputElement).value;

    if (!amount || amount < 10000) {
      setError('Nominal pembayaran minimal Rp 10.000');
      return;
    }
    if (!method) {
      setError('Metode pembayaran harus dipilih');
      return;
    }

    const paymentData: PaymentRequest = { amount, method: method as 'cash' | 'transfer', note: note || undefined };
    setIsLoadingSubmit(true);

    try {
      await createPayment(transactionId, paymentData);
      
      await fetchTransactionData();
      
      setIsDialogOpen(false);
      e.currentTarget.reset();
      setSelectedMethod('');
      
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan tak terduga.');
    } finally {
      setIsLoadingSubmit(false);
    }
  };
  
  const remainingDebt = transaction ? transaction.grand_total - totalPaid : 0;

  if (isLoadingData) {
    return (
      <div className="p-6 flex justify-center items-center">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Memuat data...</span>
      </div>
    );
  }

  if (error && !transaction) {
    return (
      <div className="p-6">
        <p className="text-red-600">Error: {error}</p>
      </div>
    );
  }

  if (!transaction) {
    return (
      <div className="p-6">
        <p>Data transaksi tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Transaction Summary */}
      <Card>
        <CardHeader><CardTitle>Detail Transaksi</CardTitle></CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p><strong>Nomor Transaksi:</strong> {transaction.transaction_number}</p>
          <p><strong>Total Tagihan:</strong> Rp {formatCurrency(transaction.grand_total)}</p>
          <p><strong>Total Dibayar:</strong> Rp {formatCurrency(totalPaid)}</p>
          <p><strong>Sisa Hutang:</strong> Rp {formatCurrency(remainingDebt)}</p>
          <p className="flex items-center gap-2">
            <strong>Status:</strong>
            <span className={`px-2 py-1 rounded text-white text-xs ${transaction.status === 'lunas' ? "bg-green-600" : "bg-yellow-600"}`}>
              {transaction.status === 'lunas' ? "Lunas" : "Belum Lunas"}
            </span>
          </p>
        </CardContent>
      </Card>

      <Separator />

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <Card>
          <CardHeader>
            <CardTitle>Daftar Pembayaran</CardTitle>
            <CardAction>
              <DialogTrigger asChild>
                <Button>Bayar Sekarang</Button>
              </DialogTrigger>
            </CardAction>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Nominal</TableHead>
                  <TableHead>Metode</TableHead>
                  <TableHead>Catatan</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transaction.payments.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-4">Belum ada pembayaran</TableCell>
                  </TableRow>
                )}
                {transaction.payments.map((pay) => (
                  <TableRow key={pay.id}>
                    <TableCell>{pay.date}</TableCell>
                    <TableCell>Rp {formatCurrency(Number(pay.amount))}</TableCell>
                    <TableCell>{pay.method}</TableCell>
                    <TableCell>{pay.note || '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <DialogContent>
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>Tambah Pembayaran</DialogTitle>
              <DialogDescription>Isi detail pembayaran untuk transaksi {transaction.transaction_number}.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              {error && <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">{error}</div>}
              <div className="grid gap-3"><Label htmlFor="amount">Nominal</Label><Input id="amount" name="amount" type="number" placeholder="Rp 0" required /></div>
              <div className="grid gap-3">
                <Label htmlFor="method">Metode Pembayaran</Label>
                <Select value={selectedMethod} onValueChange={setSelectedMethod} required>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Pilih Metode Pembayaran" /></SelectTrigger>
                  <SelectContent><SelectItem value="cash">Cash</SelectItem><SelectItem value="transfer">Transfer</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="grid gap-3"><Label htmlFor="note">Catatan</Label><Input id="note" name="note" placeholder="Catatan (opsional)" /></div>
            </div>
            <DialogFooter>
              <DialogClose asChild><Button type="button" variant="outline">Batal</Button></DialogClose>
              <Button type="submit" disabled={isLoadingSubmit}>
                {isLoadingSubmit ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Menyimpan...</> : 'Simpan Pembayaran'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}