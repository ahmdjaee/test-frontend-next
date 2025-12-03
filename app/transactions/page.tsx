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
import React from "react";

async function Transactions() {
  const transactions = await getAllTransactions();
  return (
    <div className="min-h-screen p-10">
      <h1 className="text-2xl font-bold mb-4">Table Penjualan</h1>

      <Card>
        <CardContent>
          <Table>
            <TableCaption>List Transaksi Penjualan</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">ID</TableHead>
                <TableHead>Transaction Number</TableHead>
                <TableHead>Marketing</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Cargo Fee</TableHead>
                <TableHead>Total Balance</TableHead>
                <TableHead className="text-right">Grand Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">{transaction.id}</TableCell>
                  <TableCell>{transaction.transaction_number}</TableCell>
                  <TableCell>{transaction.marketing.name}</TableCell>
                  <TableCell>{transaction.date}</TableCell>
                  <TableCell>{transaction.cargo_fee}</TableCell>
                  <TableCell>{transaction.total_balance}</TableCell>
                  <TableCell className="text-right">{transaction.grand_total}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

export default Transactions;
