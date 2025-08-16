import { Card, CardContent } from "@/components/ui/card";
import { FileText, DollarSign, Clock, AlertTriangle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface StatsCardsProps {
  stats?: {
    totalInvoices: number;
    totalRevenue: string;
    pending: number;
    overdue: number;
  };
  isLoading: boolean;
}

export default function StatsCards({ stats, isLoading }: StatsCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Skeleton className="w-6 h-6" />
                </div>
                <div className="ml-4 space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-6 w-16" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const statsConfig = [
    {
      title: "Total Invoices",
      value: stats?.totalInvoices || 0,
      icon: FileText,
      bgColor: "bg-blue-50",
      iconColor: "text-primary",
      testId: "stat-total-invoices",
    },
    {
      title: "Total Revenue",
      value: `$${parseFloat(stats?.totalRevenue || "0").toLocaleString()}`,
      icon: DollarSign,
      bgColor: "bg-green-50",
      iconColor: "text-success",
      testId: "stat-total-revenue",
    },
    {
      title: "Pending",
      value: stats?.pending || 0,
      icon: Clock,
      bgColor: "bg-yellow-50",
      iconColor: "text-warning",
      testId: "stat-pending",
    },
    {
      title: "Overdue",
      value: stats?.overdue || 0,
      icon: AlertTriangle,
      bgColor: "bg-red-50",
      iconColor: "text-error",
      testId: "stat-overdue",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statsConfig.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`p-2 ${stat.bgColor} rounded-lg`}>
                  <Icon className={`${stat.iconColor} text-xl`} size={20} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p 
                    className="text-2xl font-bold text-gray-900" 
                    data-testid={stat.testId}
                  >
                    {stat.value}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
