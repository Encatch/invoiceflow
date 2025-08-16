import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'failed':
      return 'bg-red-100 text-red-800';
    case 'refunded':
      return 'bg-gray-100 text-gray-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getMethodIcon = (method: string) => {
  switch (method) {
    case 'credit_card':
      return '💳';
    case 'bank_transfer':
      return '🏦';
    case 'paypal':
      return '🌐';
    case 'check':
      return '📄';
    case 'cash':
      return '💵';
    default:
      return '💳';
  }
};

export default function Payments() {
  const [search, setSearch] = useState("");
  const [methodFilter, setMethodFilter] = useState("all");

  const { data: paymentsData, isLoading } = useQuery({
    queryKey: ["/api/payments"],
  });

  const filteredPayments = paymentsData?.payments?.filter((payment: any) => {
    const matchesSearch = payment.paymentNumber?.toLowerCase().includes(search.toLowerCase()) ||
                         payment.customer?.name?.toLowerCase().includes(search.toLowerCase()) ||
                         payment.invoice?.invoiceNumber?.toLowerCase().includes(search.toLowerCase());
    const matchesMethod = methodFilter === "all" || payment.method === methodFilter;
    return matchesSearch && matchesMethod;
  }) || [];

  return (
    <div className="p-6" data-testid="page-payments">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <Input
              placeholder="Search payments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 w-64"
              data-testid="input-search-payments"
            />
          </div>
          <Select value={methodFilter} onValueChange={setMethodFilter}>
            <SelectTrigger className="w-40" data-testid="select-method-filter">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Methods</SelectItem>
              <SelectItem value="credit_card">Credit Card</SelectItem>
              <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
              <SelectItem value="paypal">PayPal</SelectItem>
              <SelectItem value="check">Check</SelectItem>
              <SelectItem value="cash">Cash</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button data-testid="button-record-payment">
          Record Payment
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>Payment ID</TableHead>
                <TableHead>Invoice</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayments.map((payment: any) => (
                <TableRow key={payment.id} className="hover:bg-gray-50">
                  <TableCell>
                    <span 
                      className="text-sm font-medium text-gray-900"
                      data-testid={`text-payment-number-${payment.id}`}
                    >
                      {payment.paymentNumber}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-primary cursor-pointer hover:underline">
                      {payment.invoice?.invoiceNumber || 'N/A'}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm text-gray-900">
                    {payment.customer?.name || 'Unknown Customer'}
                  </TableCell>
                  <TableCell className="text-sm text-gray-900">
                    ${parseFloat(payment.amount || "0").toFixed(2)}
                  </TableCell>
                  <TableCell className="text-sm text-gray-900">
                    <div className="flex items-center space-x-2">
                      <span>{getMethodIcon(payment.method)}</span>
                      <span>
                        {payment.method?.replace('_', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-gray-900">
                    {new Date(payment.paymentDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="secondary" 
                      className={getStatusColor(payment.status)}
                      data-testid={`badge-payment-status-${payment.id}`}
                    >
                      {payment.status?.charAt(0).toUpperCase() + payment.status?.slice(1)}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {filteredPayments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    No payments found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
