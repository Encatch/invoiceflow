import { 
  users, customers, products, invoices, invoiceItems, payments, companies, taxRates,
  type User, type InsertUser, type Customer, type InsertCustomer, 
  type Product, type InsertProduct, type Invoice, type InsertInvoice,
  type InvoiceItem, type InsertInvoiceItem, type Payment, type InsertPayment,
  type Company, type InsertCompany, type TaxRate, type InsertTaxRate
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql, count } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Companies
  getCompany(id: string): Promise<Company | undefined>;
  createCompany(company: InsertCompany): Promise<Company>;
  updateCompany(id: string, company: Partial<InsertCompany>): Promise<Company>;

  // Customers
  getCustomers(companyId: string, limit?: number, offset?: number): Promise<{ customers: Customer[], total: number }>;
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer>;
  deleteCustomer(id: string): Promise<void>;

  // Products
  getProducts(companyId: string, limit?: number, offset?: number): Promise<{ products: Product[], total: number }>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;

  // Tax Rates
  getTaxRates(companyId: string): Promise<TaxRate[]>;
  createTaxRate(taxRate: InsertTaxRate): Promise<TaxRate>;

  // Invoices
  getInvoices(companyId: string, limit?: number, offset?: number, status?: string): Promise<{ invoices: any[], total: number }>;
  getInvoice(id: string): Promise<any | undefined>;
  createInvoice(invoice: InsertInvoice, items: InsertInvoiceItem[]): Promise<Invoice>;
  updateInvoice(id: string, invoice: Partial<InsertInvoice>): Promise<Invoice>;
  deleteInvoice(id: string): Promise<void>;
  getInvoiceStats(companyId: string): Promise<{
    totalInvoices: number;
    totalRevenue: string;
    pending: number;
    overdue: number;
  }>;

  // Payments
  getPayments(companyId: string, limit?: number, offset?: number): Promise<{ payments: any[], total: number }>;
  getPayment(id: string): Promise<Payment | undefined>;
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePayment(id: string, payment: Partial<InsertPayment>): Promise<Payment>;
  deletePayment(id: string): Promise<void>;

  // Dashboard
  getRecentInvoices(companyId: string, limit?: number): Promise<any[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getCompany(id: string): Promise<Company | undefined> {
    const [company] = await db.select().from(companies).where(eq(companies.id, id));
    return company || undefined;
  }

  async createCompany(insertCompany: InsertCompany): Promise<Company> {
    const [company] = await db
      .insert(companies)
      .values(insertCompany)
      .returning();
    return company;
  }

  async updateCompany(id: string, updateCompany: Partial<InsertCompany>): Promise<Company> {
    const [company] = await db
      .update(companies)
      .set({ ...updateCompany, updatedAt: new Date() })
      .where(eq(companies.id, id))
      .returning();
    return company;
  }

  async getCustomers(companyId: string, limit = 50, offset = 0): Promise<{ customers: Customer[], total: number }> {
    const [customersResult, totalResult] = await Promise.all([
      db.select()
        .from(customers)
        .where(eq(customers.companyId, companyId))
        .limit(limit)
        .offset(offset)
        .orderBy(desc(customers.createdAt)),
      db.select({ count: count() })
        .from(customers)
        .where(eq(customers.companyId, companyId))
    ]);

    return {
      customers: customersResult,
      total: totalResult[0].count
    };
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.id, id));
    return customer || undefined;
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const [customer] = await db
      .insert(customers)
      .values(insertCustomer)
      .returning();
    return customer;
  }

  async updateCustomer(id: string, updateCustomer: Partial<InsertCustomer>): Promise<Customer> {
    const [customer] = await db
      .update(customers)
      .set({ ...updateCustomer, updatedAt: new Date() })
      .where(eq(customers.id, id))
      .returning();
    return customer;
  }

  async deleteCustomer(id: string): Promise<void> {
    await db.delete(customers).where(eq(customers.id, id));
  }

  async getProducts(companyId: string, limit = 50, offset = 0): Promise<{ products: Product[], total: number }> {
    const [productsResult, totalResult] = await Promise.all([
      db.select()
        .from(products)
        .where(and(eq(products.companyId, companyId), eq(products.isActive, true)))
        .limit(limit)
        .offset(offset)
        .orderBy(desc(products.createdAt)),
      db.select({ count: count() })
        .from(products)
        .where(and(eq(products.companyId, companyId), eq(products.isActive, true)))
    ]);

    return {
      products: productsResult,
      total: totalResult[0].count
    };
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product || undefined;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db
      .insert(products)
      .values(insertProduct)
      .returning();
    return product;
  }

  async updateProduct(id: string, updateProduct: Partial<InsertProduct>): Promise<Product> {
    const [product] = await db
      .update(products)
      .set({ ...updateProduct, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    return product;
  }

  async deleteProduct(id: string): Promise<void> {
    await db.update(products)
      .set({ isActive: false, updatedAt: new Date() })
      .where(eq(products.id, id));
  }

  async getTaxRates(companyId: string): Promise<TaxRate[]> {
    return await db.select()
      .from(taxRates)
      .where(eq(taxRates.companyId, companyId))
      .orderBy(desc(taxRates.isDefault), taxRates.name);
  }

  async createTaxRate(insertTaxRate: InsertTaxRate): Promise<TaxRate> {
    const [taxRate] = await db
      .insert(taxRates)
      .values(insertTaxRate)
      .returning();
    return taxRate;
  }

  async getInvoices(companyId: string, limit = 50, offset = 0, status?: string): Promise<{ invoices: any[], total: number }> {
    let whereCondition = eq(invoices.companyId, companyId);
    if (status && status !== 'all') {
      whereCondition = and(whereCondition, eq(invoices.status, status as any));
    }

    const [invoicesResult, totalResult] = await Promise.all([
      db.select({
        id: invoices.id,
        invoiceNumber: invoices.invoiceNumber,
        status: invoices.status,
        total: invoices.total,
        dueDate: invoices.dueDate,
        issueDate: invoices.issueDate,
        currency: invoices.currency,
        customer: {
          id: customers.id,
          name: customers.name,
          email: customers.email,
        }
      })
        .from(invoices)
        .leftJoin(customers, eq(invoices.customerId, customers.id))
        .where(whereCondition)
        .limit(limit)
        .offset(offset)
        .orderBy(desc(invoices.createdAt)),
      db.select({ count: count() })
        .from(invoices)
        .where(whereCondition)
    ]);

    return {
      invoices: invoicesResult,
      total: totalResult[0].count
    };
  }

  async getInvoice(id: string): Promise<any | undefined> {
    const [invoice] = await db.select({
      id: invoices.id,
      invoiceNumber: invoices.invoiceNumber,
      status: invoices.status,
      subtotal: invoices.subtotal,
      taxAmount: invoices.taxAmount,
      total: invoices.total,
      dueDate: invoices.dueDate,
      issueDate: invoices.issueDate,
      currency: invoices.currency,
      notes: invoices.notes,
      terms: invoices.terms,
      customer: {
        id: customers.id,
        name: customers.name,
        email: customers.email,
        phone: customers.phone,
        address: customers.address,
      }
    })
      .from(invoices)
      .leftJoin(customers, eq(invoices.customerId, customers.id))
      .where(eq(invoices.id, id));

    if (!invoice) return undefined;

    const items = await db.select()
      .from(invoiceItems)
      .where(eq(invoiceItems.invoiceId, id))
      .orderBy(invoiceItems.sortOrder);

    return { ...invoice, items };
  }

  async createInvoice(insertInvoice: InsertInvoice, items: InsertInvoiceItem[]): Promise<Invoice> {
    return await db.transaction(async (tx) => {
      const [invoice] = await tx
        .insert(invoices)
        .values(insertInvoice)
        .returning();

      if (items.length > 0) {
        await tx
          .insert(invoiceItems)
          .values(items.map(item => ({ ...item, invoiceId: invoice.id })));
      }

      return invoice;
    });
  }

  async updateInvoice(id: string, updateInvoice: Partial<InsertInvoice>): Promise<Invoice> {
    const [invoice] = await db
      .update(invoices)
      .set({ ...updateInvoice, updatedAt: new Date() })
      .where(eq(invoices.id, id))
      .returning();
    return invoice;
  }

  async deleteInvoice(id: string): Promise<void> {
    await db.delete(invoices).where(eq(invoices.id, id));
  }

  async getInvoiceStats(companyId: string): Promise<{
    totalInvoices: number;
    totalRevenue: string;
    pending: number;
    overdue: number;
  }> {
    const [stats] = await db.select({
      totalInvoices: count(),
      totalRevenue: sql<string>`COALESCE(SUM(CASE WHEN status = 'paid' THEN total ELSE 0 END), 0)`,
      pending: sql<number>`COUNT(CASE WHEN status = 'sent' THEN 1 END)`,
      overdue: sql<number>`COUNT(CASE WHEN status = 'overdue' THEN 1 END)`,
    })
      .from(invoices)
      .where(eq(invoices.companyId, companyId));

    return {
      totalInvoices: stats.totalInvoices,
      totalRevenue: stats.totalRevenue,
      pending: stats.pending,
      overdue: stats.overdue,
    };
  }

  async getPayments(companyId: string, limit = 50, offset = 0): Promise<{ payments: any[], total: number }> {
    const [paymentsResult, totalResult] = await Promise.all([
      db.select({
        id: payments.id,
        paymentNumber: payments.paymentNumber,
        amount: payments.amount,
        paymentDate: payments.paymentDate,
        method: payments.method,
        status: payments.status,
        reference: payments.reference,
        invoice: {
          id: invoices.id,
          invoiceNumber: invoices.invoiceNumber,
        },
        customer: {
          id: customers.id,
          name: customers.name,
        }
      })
        .from(payments)
        .leftJoin(invoices, eq(payments.invoiceId, invoices.id))
        .leftJoin(customers, eq(payments.customerId, customers.id))
        .where(eq(payments.companyId, companyId))
        .limit(limit)
        .offset(offset)
        .orderBy(desc(payments.createdAt)),
      db.select({ count: count() })
        .from(payments)
        .where(eq(payments.companyId, companyId))
    ]);

    return {
      payments: paymentsResult,
      total: totalResult[0].count
    };
  }

  async getPayment(id: string): Promise<Payment | undefined> {
    const [payment] = await db.select().from(payments).where(eq(payments.id, id));
    return payment || undefined;
  }

  async createPayment(insertPayment: InsertPayment): Promise<Payment> {
    const [payment] = await db
      .insert(payments)
      .values(insertPayment)
      .returning();
    return payment;
  }

  async updatePayment(id: string, updatePayment: Partial<InsertPayment>): Promise<Payment> {
    const [payment] = await db
      .update(payments)
      .set({ ...updatePayment, updatedAt: new Date() })
      .where(eq(payments.id, id))
      .returning();
    return payment;
  }

  async deletePayment(id: string): Promise<void> {
    await db.delete(payments).where(eq(payments.id, id));
  }

  async getRecentInvoices(companyId: string, limit = 5): Promise<any[]> {
    return await db.select({
      id: invoices.id,
      invoiceNumber: invoices.invoiceNumber,
      status: invoices.status,
      total: invoices.total,
      customer: {
        id: customers.id,
        name: customers.name,
      }
    })
      .from(invoices)
      .leftJoin(customers, eq(invoices.customerId, customers.id))
      .where(eq(invoices.companyId, companyId))
      .limit(limit)
      .orderBy(desc(invoices.createdAt));
  }
}

export const storage = new DatabaseStorage();
