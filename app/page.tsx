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
import { getAllCommissions } from "@/lib/api";

export default async function Home() {
  const commissions = await getAllCommissions();

  return (
    <div className="min-h-screen p-10">
      {/* Commission Tier Info */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold mb-4">Tier Komisi</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent>
              <div className="text-2xl font-bold text-gray-400 mb-2">0%</div>
              <div className="text-sm text-gray-600">Rp 0 - 100 Juta</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600 mb-2">2.5%</div>
              <div className="text-sm text-gray-600">Rp 100 - 200 Juta</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2">5%</div>
              <div className="text-sm text-gray-600">Rp 200 - 500 Juta</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600 mb-2">10%</div>
              <div className="text-sm text-gray-600"> Rp 500 Juta</div>
            </CardContent>
          </Card>
        </div>
      </div>

      <h1 className="text-2xl font-bold mb-4">Perhitungan Komisi</h1>

      {/* Commission Calculator */}
      <Card>
        <CardContent>
          <Table>
            <TableCaption>Hasil perhitungan komisi</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Marketing</TableHead>
                <TableHead>Bulan</TableHead>
                <TableHead>Omzet</TableHead>
                <TableHead>Komisi %</TableHead>
                <TableHead className="text-right">Komisi Nominal</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {commissions.map((commission, i) => (
                <TableRow key={i}>
                  <TableCell>{commission.marketing}</TableCell>
                  <TableCell>{commission.bulan}</TableCell>
                  <TableCell>{commission.omzet}</TableCell>
                  <TableCell>{commission.komisi_persen}</TableCell>
                  <TableCell className="text-right">
                    {commission.komisi_nominal}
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
