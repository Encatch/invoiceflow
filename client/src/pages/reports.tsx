import { BarChart3, CreditCard, Percent } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const reports = [
  {
    title: "Sales Report",
    description: "Revenue and sales analytics",
    icon: BarChart3,
    borderColor: "border-l-primary",
    iconColor: "text-primary",
    buttonColor: "bg-primary hover:bg-blue-700",
    testId: "report-sales",
  },
  {
    title: "Payment Report", 
    description: "Payment status and trends",
    icon: CreditCard,
    borderColor: "border-l-success",
    iconColor: "text-success",
    buttonColor: "bg-success hover:bg-green-700",
    testId: "report-payments",
  },
  {
    title: "Tax Report",
    description: "Tax calculations and summaries", 
    icon: Percent,
    borderColor: "border-l-warning",
    iconColor: "text-warning",
    buttonColor: "bg-warning hover:bg-yellow-600",
    testId: "report-tax",
  },
];

export default function Reports() {
  return (
    <div className="p-6" data-testid="page-reports">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <Card key={report.title} className={`border-l-4 ${report.borderColor}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {report.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {report.description}
                    </p>
                  </div>
                  <Icon className={`text-2xl ${report.iconColor}`} size={32} />
                </div>
                <Button 
                  className={`mt-4 w-full text-white ${report.buttonColor} transition-colors`}
                  data-testid={`button-generate-${report.testId}`}
                >
                  Generate Report
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
