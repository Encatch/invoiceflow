import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";

interface RecentInvoicesProps {
  invoices?: any[];
  isLoading: boolean;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'paid':
      return 'bg-green-100 text-green-800';
    case 'sent':
      return 'bg-yellow-100 text-yellow-800';
    case 'overdue':
      return 'bg-red-100 text-red-800';
    case 'draft':
      return 'bg-gray-100 text-gray-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default function RecentInvoices({ invoices, isLoading }: RecentInvoicesProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-3 w-16" />
                </div>
                <div className="text-right space-y-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-12" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Invoices</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {invoices?.map((invoice) => (
            <div key={invoice.id} className="flex items-center justify-between" data-testid={`invoice-${invoice.id}`}>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {invoice.invoiceNumber}
                </p>
                <p className="text-xs text-gray-500">
                  {invoice.customer?.name || 'Unknown Customer'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  ${parseFloat(invoice.total || "0").toFixed(2)}
                </p>
                <Badge 
                  variant="secondary" 
                  className={getStatusColor(invoice.status)}
                >
                  {invoice.status?.charAt(0).toUpperCase() + invoice.status?.slice(1)}
                </Badge>
              </div>
            </div>
          )) || (
            <p className="text-sm text-gray-500 text-center py-4">
              No invoices found
            </p>
          )}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <Link href="/invoices">
            <Button variant="ghost" className="w-full">
              View All Invoices
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
