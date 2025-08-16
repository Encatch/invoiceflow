import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Building, Users, Percent, DollarSign, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const companySettingsSchema = z.object({
  name: z.string().min(1, "Company name is required"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  address: z.string().optional(),
  taxId: z.string().optional(),
  website: z.string().optional(),
  currency: z.string().min(1, "Currency is required"),
});

type CompanySettingsData = z.infer<typeof companySettingsSchema>;

const taxRateSchema = z.object({
  name: z.string().min(1, "Tax rate name is required"),
  rate: z.string().min(1, "Tax rate is required"),
  description: z.string().optional(),
  isDefault: z.boolean().default(false),
});

type TaxRateData = z.infer<typeof taxRateSchema>;

const emailTemplateSchema = z.object({
  subject: z.string().min(1, "Subject is required"),
  body: z.string().min(1, "Email body is required"),
});

type EmailTemplateData = z.infer<typeof emailTemplateSchema>;

const settingsNavigation = [
  {
    id: "company",
    name: "Company Settings",
    icon: Building,
  },
  {
    id: "users",
    name: "User Management", 
    icon: Users,
  },
  {
    id: "tax",
    name: "Tax Settings",
    icon: Percent,
  },
  {
    id: "currency",
    name: "Currency Settings",
    icon: DollarSign,
  },
  {
    id: "email",
    name: "Email Templates",
    icon: Mail,
  },
];

const currencies = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥" },
];

export default function Settings() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("company");

  const companyForm = useForm<CompanySettingsData>({
    resolver: zodResolver(companySettingsSchema),
    defaultValues: {
      name: "Your Company Name",
      email: "contact@company.com",
      phone: "+1 (555) 123-4567",
      address: "123 Business St, City, State 12345",
      taxId: "123-45-6789",
      website: "https://yourcompany.com",
      currency: "USD",
    },
  });

  const taxForm = useForm<TaxRateData>({
    resolver: zodResolver(taxRateSchema),
    defaultValues: {
      name: "",
      rate: "",
      description: "",
      isDefault: false,
    },
  });

  const emailForm = useForm<EmailTemplateData>({
    resolver: zodResolver(emailTemplateSchema),
    defaultValues: {
      subject: "Invoice from {{company_name}} - {{invoice_number}}",
      body: "Dear {{customer_name}},\n\nPlease find attached your invoice {{invoice_number}} for the amount of {{total_amount}}.\n\nDue Date: {{due_date}}\n\nThank you for your business!\n\nBest regards,\n{{company_name}}",
    },
  });

  const onSubmitCompany = (data: CompanySettingsData) => {
    // TODO: Implement company settings update
    toast({
      title: "Success",
      description: "Company settings updated successfully",
    });
  };

  const onSubmitTaxRate = (data: TaxRateData) => {
    // TODO: Implement tax rate creation
    toast({
      title: "Success", 
      description: "Tax rate added successfully",
    });
    taxForm.reset();
  };

  const onSubmitEmailTemplate = (data: EmailTemplateData) => {
    // TODO: Implement email template update
    toast({
      title: "Success",
      description: "Email template updated successfully",
    });
  };

  return (
    <div className="p-6" data-testid="page-settings">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Settings Navigation */}
          <div className="lg:col-span-1">
            <TabsList className="flex lg:flex-col h-auto w-full bg-transparent space-x-1 lg:space-x-0 lg:space-y-1 p-1">
              {settingsNavigation.map((item) => {
                const Icon = item.icon;
                return (
                  <TabsTrigger
                    key={item.id}
                    value={item.id}
                    className={cn(
                      "w-full justify-start px-3 py-2 text-sm font-medium transition-colors",
                      "data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900",
                      "data-[state=inactive]:text-gray-600 data-[state=inactive]:hover:bg-gray-50"
                    )}
                    data-testid={`tab-${item.id}`}
                  >
                    <Icon className="mr-3" size={16} />
                    {item.name}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-3">
            {/* Company Settings */}
            <TabsContent value="company" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Company Settings</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={companyForm.handleSubmit(onSubmitCompany)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Company Name *</Label>
                        <Input
                          {...companyForm.register("name")}
                          data-testid="input-company-name"
                        />
                        {companyForm.formState.errors.name && (
                          <p className="text-sm text-red-600">{companyForm.formState.errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="taxId">Tax ID</Label>
                        <Input
                          {...companyForm.register("taxId")}
                          data-testid="input-company-tax-id"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Textarea
                        {...companyForm.register("address")}
                        rows={3}
                        data-testid="input-company-address"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          type="tel"
                          {...companyForm.register("phone")}
                          data-testid="input-company-phone"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          type="email"
                          {...companyForm.register("email")}
                          data-testid="input-company-email"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="website">Website</Label>
                        <Input
                          type="url"
                          {...companyForm.register("website")}
                          data-testid="input-company-website"
                        />
                      </div>
                      <div>
                        <Label htmlFor="currency">Default Currency *</Label>
                        <Select 
                          value={companyForm.watch("currency")} 
                          onValueChange={(value) => companyForm.setValue("currency", value)}
                        >
                          <SelectTrigger data-testid="select-company-currency">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {currencies.map((currency) => (
                              <SelectItem key={currency.code} value={currency.code}>
                                {currency.symbol} {currency.name} ({currency.code})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button type="submit" data-testid="button-save-company">
                        Save Changes
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* User Management */}
            <TabsContent value="users" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>User Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-gray-500">
                    <Users size={48} className="mx-auto mb-4 text-gray-300" />
                    <p>User management functionality will be implemented in future versions.</p>
                    <p className="text-sm mt-2">This will include user roles, permissions, and access control.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Tax Settings */}
            <TabsContent value="tax" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Tax Settings</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={taxForm.handleSubmit(onSubmitTaxRate)} className="space-y-4 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="taxName">Tax Rate Name *</Label>
                        <Input
                          {...taxForm.register("name")}
                          placeholder="e.g., Sales Tax, VAT"
                          data-testid="input-tax-name"
                        />
                        {taxForm.formState.errors.name && (
                          <p className="text-sm text-red-600">{taxForm.formState.errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="taxRate">Rate (%) *</Label>
                        <Input
                          type="number"
                          step="0.01"
                          {...taxForm.register("rate")}
                          placeholder="8.5"
                          data-testid="input-tax-rate"
                        />
                        {taxForm.formState.errors.rate && (
                          <p className="text-sm text-red-600">{taxForm.formState.errors.rate.message}</p>
                        )}
                      </div>
                      <div className="flex items-end">
                        <Button type="submit" className="w-full" data-testid="button-add-tax-rate">
                          Add Tax Rate
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="taxDescription">Description</Label>
                      <Input
                        {...taxForm.register("description")}
                        placeholder="Optional description"
                        data-testid="input-tax-description"
                      />
                    </div>
                  </form>

                  <div className="border-t pt-6">
                    <h4 className="font-medium text-gray-900 mb-4">Current Tax Rates</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">Sales Tax</p>
                          <p className="text-sm text-gray-600">Standard sales tax rate</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">8.5%</p>
                          <p className="text-xs text-green-600">Default</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Currency Settings */}
            <TabsContent value="currency" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Currency Settings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <Label htmlFor="baseCurrency">Base Currency</Label>
                      <Select defaultValue="USD">
                        <SelectTrigger data-testid="select-base-currency">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {currencies.map((currency) => (
                            <SelectItem key={currency.code} value={currency.code}>
                              {currency.symbol} {currency.name} ({currency.code})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <p className="text-sm text-gray-600 mt-2">
                        This will be the default currency for new invoices and pricing.
                      </p>
                    </div>

                    <div className="border-t pt-6">
                      <h4 className="font-medium text-gray-900 mb-4">Supported Currencies</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {currencies.map((currency) => (
                          <div key={currency.code} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <p className="font-medium text-gray-900">{currency.name}</p>
                              <p className="text-sm text-gray-600">{currency.code}</p>
                            </div>
                            <div className="text-2xl">{currency.symbol}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Email Templates */}
            <TabsContent value="email" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Email Templates</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={emailForm.handleSubmit(onSubmitEmailTemplate)} className="space-y-6">
                    <div>
                      <Label htmlFor="subject">Invoice Email Subject *</Label>
                      <Input
                        {...emailForm.register("subject")}
                        data-testid="input-email-subject"
                      />
                      {emailForm.formState.errors.subject && (
                        <p className="text-sm text-red-600">{emailForm.formState.errors.subject.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="body">Email Body *</Label>
                      <Textarea
                        {...emailForm.register("body")}
                        rows={10}
                        data-testid="input-email-body"
                      />
                      {emailForm.formState.errors.body && (
                        <p className="text-sm text-red-600">{emailForm.formState.errors.body.message}</p>
                      )}
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">Available Variables</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                        <p><code className="bg-white px-1 rounded">{'{{company_name}}'}</code> - Your company name</p>
                        <p><code className="bg-white px-1 rounded">{'{{customer_name}}'}</code> - Customer name</p>
                        <p><code className="bg-white px-1 rounded">{'{{invoice_number}}'}</code> - Invoice number</p>
                        <p><code className="bg-white px-1 rounded">{'{{total_amount}}'}</code> - Total amount</p>
                        <p><code className="bg-white px-1 rounded">{'{{due_date}}'}</code> - Due date</p>
                        <p><code className="bg-white px-1 rounded">{'{{issue_date}}'}</code> - Issue date</p>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button type="submit" data-testid="button-save-email-template">
                        Save Template
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </div>
      </Tabs>
    </div>
  );
}
