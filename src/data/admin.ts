export type AdminSale = {
  id: string;
  customer: string;
  product: string;
  amount: number;
  status: "Paid" | "Pending";
  date: string;
};

export type AdminWriteUp = {
  id: string;
  title: string;
  category: string;
  status: "Draft" | "Published";
  date: string;
};

export const adminSales: AdminSale[] = [
  { id: "SO-1048", customer: "A. Okafor", product: "Oligocaps", amount: 9500, status: "Paid", date: "12 Dec 2026" },
  { id: "SO-1047", customer: "M. Bello", product: "Afroganiks Bitters", amount: 3500, status: "Paid", date: "11 Dec 2026" },
  { id: "SO-1046", customer: "C. Nwosu", product: "Greenolax", amount: 5000, status: "Pending", date: "10 Dec 2026" },
  { id: "SO-1045", customer: "K. Mensah", product: "Afroganiks Wellness Tea", amount: 10980, status: "Paid", date: "09 Dec 2026" },
];

export const adminWriteUps: AdminWriteUp[] = [
  { id: "WR-001", title: "Building Africa's Manufacturing Future", category: "Company News", status: "Draft", date: "12 Dec 2026" },
  { id: "WR-002", title: "Responsible Resource Value Addition", category: "Sustainability", status: "Published", date: "08 Dec 2026" },
  { id: "WR-003", title: "From Research to Production", category: "Innovation", status: "Draft", date: "05 Dec 2026" },
];

export const formatAdminCurrency = (amount: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(amount);
