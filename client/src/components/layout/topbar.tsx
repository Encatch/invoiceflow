import { useState } from "react";
import { Bell, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import InvoiceModal from "@/components/invoice/invoice-modal";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/dashboard": "Dashboard",
  "/invoices": "Invoices",
  "/customers": "Customers",
  "/products": "Products & Services",
  "/payments": "Payments",
  "/reports": "Reports",
  "/settings": "Settings",
};

export default function TopBar() {
  const [location] = useLocation();
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  
  const pageTitle = pageTitles[location] || "InvoiceFlow";
  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-gray-900">{pageTitle}</h2>
            <span className="text-sm text-gray-500">{currentDate}</span>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="relative">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 block h-2 w-2 rounded-full bg-red-400"></span>
            </Button>
            <Button 
              onClick={() => setShowInvoiceModal(true)}
              data-testid="button-new-invoice"
            >
              <Plus className="mr-2" size={16} />
              New Invoice
            </Button>
          </div>
        </div>
      </header>

      <InvoiceModal 
        open={showInvoiceModal} 
        onOpenChange={setShowInvoiceModal} 
      />
    </>
  );
}
