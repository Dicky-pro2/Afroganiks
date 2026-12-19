import { BarChart3, BookOpenText, CheckCircle2, FileText, ImagePlus, LayoutDashboard, LockKeyhole, LogOut, PackagePlus, Pencil, Plus, Receipt, Save, ShoppingBag, Trash2, UsersRound, type LucideIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { industries, type CorporateProduct, type ProductStatus } from "../data/corporate";
import { formatAdminCurrency } from "../data/admin";
import { adminApi, type AdminSale, type AdminWriteUp } from "../lib/api";
import { Button } from "../components/ui/Button";
import { cn } from "../lib/utils";
import { corporateProductsQueryKey, useCorporateProducts } from "../hooks/useCorporateProducts";
import { getSupabase, isSupabaseConfigured } from "../utils/supabase";

type AdminTab = "overview" | "products" | "sales" | "writeups";


const tabs: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: ShoppingBag },
  { id: "sales", label: "Sales", icon: Receipt },
  { id: "writeups", label: "Write-ups", icon: BookOpenText },
];

function AdminDashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: products = [], error: productLoadError } = useCorporateProducts();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sales, setSales] = useState<AdminSale[]>([]);
  const [writeUps, setWriteUps] = useState<AdminWriteUp[]>([]);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showWriteUpForm, setShowWriteUpForm] = useState(false);
  const [notice, setNotice] = useState("");
  const [productError, setProductError] = useState("");
  const [savingProduct, setSavingProduct] = useState(false);
  const [productImage, setProductImage] = useState<File | null>(null);
  const [newProduct, setNewProduct] = useState({ name: "", division: "nutraceuticals", status: "In Development" as ProductStatus, category: "", summary: "" });
  const [newWriteUp, setNewWriteUp] = useState({ title: "", category: "Company News", status: "Draft" as AdminWriteUp["status"] });

  const paidSales = useMemo(() => sales.filter((sale) => sale.status === "Paid"), [sales]);
  const totalSales = paidSales.reduce((sum, sale) => sum + sale.amount, 0);

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  };

  const addProduct = async () => {
    if (!newProduct.name.trim() || !newProduct.category.trim()) {
      setProductError("Enter a product name and category before saving.");
      return;
    }
    const productName = newProduct.name.trim();
    const slug = productName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    setSavingProduct(true);
    setProductError("");
    try {
      const image = productImage ? await adminApi.uploadProductImage(productImage) : undefined;
      const product = await adminApi.createProduct({
        slug,
        name: productName,
        division: newProduct.division as (typeof industries)[number]["slug"],
        category: newProduct.category.trim(),
        status: newProduct.status,
        summary: newProduct.summary.trim() || "Product information to be completed.",
        ...(image ? { image } : {}),
      });
      queryClient.setQueryData<CorporateProduct[]>(corporateProductsQueryKey, (current = []) => [
        product,
        ...current.filter((item) => item.slug !== product.slug),
      ]);
      setNewProduct({ name: "", division: "nutraceuticals", status: "In Development", category: "", summary: "" });
      setProductImage(null);
      setShowProductForm(false);
      showNotice("Product saved to the catalogue.");
    } catch (error) {
      setProductError(error instanceof Error ? `Could not save product: ${error.message}` : "Could not save product. Please try again.");
    } finally {
      setSavingProduct(false);
    }
  };

  const addWriteUp = () => {
    if (!newWriteUp.title.trim()) return;
    setWriteUps((current) => [{ id: `WR-${Date.now()}`, title: newWriteUp.title.trim(), category: newWriteUp.category, status: newWriteUp.status, date: "12 Dec 2026" }, ...current]);
    setNewWriteUp({ title: "", category: "Company News", status: "Draft" });
    setShowWriteUpForm(false);
    showNotice("Write-up added to the admin list.");
  };

  return <div className="min-h-[calc(100vh-5rem)] bg-[#f5f4ef]">
    <div className="container-shell py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">Owner workspace</p><h1 className="mt-2 font-serif text-4xl font-semibold text-charcoal">Admin Dashboard</h1><p className="mt-2 text-sm text-charcoal/65">Manage products, review sales, and prepare company write-ups.</p></div><div className="flex items-center gap-2"><span className="rounded-full bg-white px-3 py-2 text-xs font-extrabold text-charcoal/55">Owner workspace</span><button type="button" onClick={() => { void getSupabase().auth.signOut(); }} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-forest-900/10 bg-white px-3 text-xs font-extrabold text-charcoal/70 hover:bg-forest-50"><LogOut className="h-4 w-4" /> Log out</button></div></div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[220px_1fr]">
        <aside className="h-fit rounded-xl border border-forest-900/10 bg-white p-2 shadow-sm"><nav className="grid gap-1">{tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" onClick={() => setActiveTab(id)} className={cn("flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-extrabold transition", activeTab === id ? "bg-forest-800 text-white" : "text-charcoal/70 hover:bg-forest-50 hover:text-forest-900")}><Icon className="h-4 w-4" />{label}</button>)}</nav><div className="mt-5 border-t border-forest-900/10 p-3 text-xs leading-5 text-charcoal/55">Manage approved company information from this workspace.</div></aside>
        <main className="min-w-0">
          {notice ? <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-4 flex items-center gap-2 rounded-lg bg-forest-800 p-3 text-sm font-bold text-white"><CheckCircle2 className="h-4 w-4" />{notice}</motion.div> : null}
          {activeTab === "overview" ? <Overview totalSales={totalSales} productCount={products.length} writeUpCount={writeUps.length} onProducts={() => setActiveTab("products")} onWriteUps={() => setActiveTab("writeups")} /> : null}
          {activeTab === "products" ? <ProductsAdmin products={products} loadError={productLoadError ? "Saved products could not be loaded from the database." : ""} productError={productError} saving={savingProduct} image={productImage} setImage={setProductImage} showForm={showProductForm} setShowForm={setShowProductForm} newProduct={newProduct} setNewProduct={setNewProduct} onAdd={() => { void addProduct(); }} /> : null}
          {activeTab === "sales" ? <SalesAdmin sales={sales} /> : null}
          {activeTab === "writeups" ? <WriteUpsAdmin writeUps={writeUps} showForm={showWriteUpForm} setShowForm={setShowWriteUpForm} newWriteUp={newWriteUp} setNewWriteUp={setNewWriteUp} onAdd={addWriteUp} /> : null}
        </main>
      </div>
    </div>
  </div>;
}

function AdminLoginPanel() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const { error: authError } = await getSupabase().auth.signInWithPassword({ email: email.trim(), password });
      if (authError) {
        const message = authError.message.toLowerCase();
        setError(message.includes("failed to fetch") ? "Unable to load. Please check your internet connection and try again." : "Login failed. Please check your email and password.");
      }
    } catch {
      setError("Login failed. Please check your internet connection and try again.");
    } finally {
      setBusy(false);
    }
  };
  return <main className="grid min-h-[calc(100vh-5rem)] place-items-center bg-[#f5f4ef] px-4 py-12"><motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md rounded-2xl border border-forest-900/10 bg-white p-7 shadow-soft"><div className="text-center"><LockKeyhole className="mx-auto h-10 w-10 text-forest-800" /><h1 className="mt-4 font-serif text-4xl font-semibold">Admin Login</h1><p className="mt-3 text-sm text-charcoal/65">Sign in with the owner account created in Supabase.</p></div><form onSubmit={handleSubmit} className="mt-7 grid gap-4"><label className="grid gap-2 text-sm font-extrabold">Email<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="min-h-12 rounded-lg border px-3 font-normal" /></label><label className="grid gap-2 text-sm font-extrabold">Password<input type="password" required value={password} onChange={(event) => setPassword(event.target.value)} className="min-h-12 rounded-lg border px-3 font-normal" /></label>{error ? <p className="rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p> : null}<Button type="submit" disabled={busy} className="w-full">{busy ? "Signing in..." : "Log In"}</Button></form></motion.section></main>;
}
export function AdminPage() {
  const [session, setSession] = useState<import("@supabase/supabase-js").Session | null>(null);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    if (!isSupabaseConfigured) { setChecking(false); return; }
    getSupabase().auth.getSession().then(({ data }) => { setSession(data.session); setChecking(false); });
    const { data } = getSupabase().auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => data.subscription.unsubscribe();
  }, []);
  if (checking) return <main className="grid min-h-[calc(100vh-5rem)] place-items-center bg-[#f5f4ef]">Checking secure access...</main>;
  return session ? <AdminDashboard /> : <AdminLoginPanel />;
}
function Overview({ totalSales, productCount, writeUpCount, onProducts, onWriteUps }: { totalSales: number; productCount: number; writeUpCount: number; onProducts: () => void; onWriteUps: () => void }) {
  const stats = [["Total paid sales", formatAdminCurrency(totalSales), BarChart3], ["Products", String(productCount), ShoppingBag], ["Write-ups", String(writeUpCount), FileText]] as [string, string, LucideIcon][];
  return <div className="grid gap-5"><div className="grid gap-4 sm:grid-cols-3">{stats.map(([label, value, Icon]) => <article key={label} className="rounded-xl border border-forest-900/10 bg-white p-5 shadow-sm"><Icon className="h-6 w-6 text-forest-800" /><p className="mt-4 text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/50">{label}</p><strong className="mt-1 block text-2xl text-forest-900">{value}</strong></article>)}</div><div className="grid gap-5 md:grid-cols-2"><article className="rounded-xl border border-forest-900/10 bg-white p-6"><PackagePlus className="h-7 w-7 text-forest-800" /><h2 className="mt-4 font-serif text-2xl font-semibold">Add a product</h2><p className="mt-2 text-sm leading-6 text-charcoal/65">Add a product name, division, status and short description.</p><Button className="mt-5" onClick={onProducts}>Manage Products</Button></article><article className="rounded-xl border border-forest-900/10 bg-white p-6"><Pencil className="h-7 w-7 text-forest-800" /><h2 className="mt-4 font-serif text-2xl font-semibold">Prepare a write-up</h2><p className="mt-2 text-sm leading-6 text-charcoal/65">Create a draft for company news, innovation, sustainability or industry education.</p><Button className="mt-5" onClick={onWriteUps}>Manage Write-ups</Button></article></div><div className="rounded-xl bg-forest-900 p-6 text-white"><div className="flex gap-3"><UsersRound className="h-6 w-6 text-[#e7d9b9]" /><div><h2 className="font-serif text-2xl font-semibold">Keep it simple</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">This dashboard intentionally stays focused on the three owner tasks requested. Authentication, database storage and real payment reporting can be connected later.</p></div></div></div></div>;
}

function ProductsAdmin({
  products,
  loadError,
  productError,
  saving,
  image,
  setImage,
  showForm,
  setShowForm,
  newProduct,
  setNewProduct,
  onAdd,
}: {
  products: CorporateProduct[];
  loadError: string;
  productError: string;
  saving: boolean;
  image: File | null;
  setImage: (file: File | null) => void;
  showForm: boolean;
  setShowForm: (show: boolean) => void;
  newProduct: { name: string; division: string; status: ProductStatus; category: string; summary: string };
  setNewProduct: (value: { name: string; division: string; status: ProductStatus; category: string; summary: string }) => void;
  onAdd: () => void;
}) {
  return <div className="grid gap-5">
    <AdminHeading title="Products" text="Add and review product listings and their current status." action={<Button onClick={() => { setShowForm(!showForm); setImage(null); }}><Plus className="h-4 w-4" /> Add Product</Button>} />
    {loadError ? <p role="alert" className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900">{loadError}</p> : null}
    {showForm ? <ProductForm key="product-form" value={newProduct} setValue={setNewProduct} image={image} setImage={setImage} error={productError} saving={saving} onAdd={onAdd} /> : null}
    <div className="grid gap-3">{products.map((product) => <article key={product.id} className="flex flex-col gap-4 rounded-xl border border-forest-900/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"><div><div className="flex flex-wrap items-center gap-2"><h2 className="font-extrabold">{product.name}</h2><span className="rounded-full bg-forest-50 px-2.5 py-1 text-[11px] font-extrabold text-forest-800">{product.status}</span></div><p className="mt-1 text-xs text-charcoal/55">{product.category} · {product.division}</p></div><div className="flex gap-2"><button type="button" aria-label={`Edit ${product.name}`} className="grid h-9 w-9 place-items-center rounded-lg border border-forest-900/10 hover:bg-forest-50"><Pencil className="h-4 w-4" /></button><button type="button" aria-label={`Delete ${product.name}`} className="grid h-9 w-9 place-items-center rounded-lg border border-red-900/10 text-red-700 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button></div></article>)}</div>
  </div>;
}

function ProductForm({
  value,
  setValue,
  image,
  setImage,
  error,
  saving,
  onAdd,
}: {
  value: { name: string; division: string; status: ProductStatus; category: string; summary: string };
  setValue: (value: { name: string; division: string; status: ProductStatus; category: string; summary: string }) => void;
  image: File | null;
  setImage: (file: File | null) => void;
  error: string;
  saving: boolean;
  onAdd: () => void;
}) {
  return <div className="rounded-xl border border-forest-900/10 bg-white p-5 shadow-sm">
    <div className="grid gap-4 md:grid-cols-2">
      <label className="grid gap-2 text-sm font-extrabold">Product name<input value={value.name} onChange={(event) => setValue({ ...value, name: event.target.value })} placeholder="e.g. Afroganiks Origin Coffee" className="min-h-11 rounded-lg border border-forest-900/10 px-3 font-normal" /></label>
      <label className="grid gap-2 text-sm font-extrabold">Category<input value={value.category} onChange={(event) => setValue({ ...value, category: event.target.value })} placeholder="e.g. Foods and beverage brands" className="min-h-11 rounded-lg border border-forest-900/10 px-3 font-normal" /></label>
      <label className="grid gap-2 text-sm font-extrabold">Division<select value={value.division} onChange={(event) => setValue({ ...value, division: event.target.value })} className="min-h-11 rounded-lg border border-forest-900/10 px-3 font-normal">{industries.map((industry) => <option key={industry.slug} value={industry.slug}>{industry.shortName}</option>)}</select></label>
      <label className="grid gap-2 text-sm font-extrabold">Status<select value={value.status} onChange={(event) => setValue({ ...value, status: event.target.value as ProductStatus })} className="min-h-11 rounded-lg border border-forest-900/10 px-3 font-normal"><option>Available</option><option>In Development</option><option>Market Enquiry</option></select></label>
      <label className="grid gap-2 text-sm font-extrabold md:col-span-2">Short description<textarea value={value.summary} onChange={(event) => setValue({ ...value, summary: event.target.value })} rows={3} placeholder="Keep this factual and approved." className="rounded-lg border border-forest-900/10 p-3 font-normal" /></label>
      <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-forest-900/20 px-3 text-sm font-bold text-charcoal/60 md:col-span-2">
        <ImagePlus className="h-5 w-5 shrink-0 text-forest-800" />
        <span>{image ? image.name : "Choose product image (optional)"}</span>
        <input type="file" accept="image/*" className="sr-only" onChange={(event) => setImage(event.target.files?.[0] ?? null)} />
      </label>
    </div>
    {error ? <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
    <Button className="mt-5" onClick={onAdd} disabled={saving}><Save className="h-4 w-4" />{saving ? "Saving..." : "Save Product"}</Button>
  </div>;
}

function SalesAdmin({ sales }: { sales: AdminSale[] }) { return <div className="grid gap-5"><AdminHeading title="Sales" text="Review recent orders and paid sales." /><div className="overflow-x-auto rounded-xl border border-forest-900/10 bg-white shadow-sm"><table className="min-w-full text-left text-sm"><thead className="border-b border-forest-900/10 bg-ivory text-xs uppercase tracking-[0.1em] text-charcoal/55"><tr><th className="px-5 py-4">Order</th><th className="px-5 py-4">Customer</th><th className="px-5 py-4">Product</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Date</th></tr></thead><tbody>{sales.map((sale) => <tr key={sale.id} className="border-b border-forest-900/10 last:border-0"><td className="px-5 py-4 font-extrabold">{sale.id}</td><td className="px-5 py-4">{sale.customer}</td><td className="px-5 py-4">{sale.product}</td><td className="px-5 py-4 font-extrabold">{formatAdminCurrency(sale.amount)}</td><td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${sale.status === "Paid" ? "bg-forest-50 text-forest-800" : "bg-amber-50 text-amber-800"}`}>{sale.status}</span></td><td className="px-5 py-4 text-charcoal/55">{sale.date}</td></tr>)}</tbody></table></div></div>; }

function WriteUpsAdmin({ writeUps, showForm, setShowForm, newWriteUp, setNewWriteUp, onAdd }: { writeUps: AdminWriteUp[]; showForm: boolean; setShowForm: (show: boolean) => void; newWriteUp: { title: string; category: string; status: AdminWriteUp["status"] }; setNewWriteUp: (value: { title: string; category: string; status: AdminWriteUp["status"] }) => void; onAdd: () => void }) { return <div className="grid gap-5"><AdminHeading title="Write-ups" text="Prepare simple drafts for Insights and corporate updates." action={<Button onClick={() => setShowForm(!showForm)}><Plus className="h-4 w-4" /> New Write-up</Button>} />{showForm ? <div className="rounded-xl border border-forest-900/10 bg-white p-5 shadow-sm"><div className="grid gap-4 md:grid-cols-[1fr_auto_auto]"><input value={newWriteUp.title} onChange={(event) => setNewWriteUp({ ...newWriteUp, title: event.target.value })} placeholder="Write-up title" className="min-h-11 rounded-lg border border-forest-900/10 px-3" /><select value={newWriteUp.category} onChange={(event) => setNewWriteUp({ ...newWriteUp, category: event.target.value })} className="min-h-11 rounded-lg border border-forest-900/10 px-3"><option>Company News</option><option>Innovation</option><option>Sustainability</option><option>Industry Education</option></select><select value={newWriteUp.status} onChange={(event) => setNewWriteUp({ ...newWriteUp, status: event.target.value as AdminWriteUp["status"] })} className="min-h-11 rounded-lg border border-forest-900/10 px-3"><option>Draft</option><option>Published</option></select></div><Button className="mt-4" onClick={onAdd}><Save className="h-4 w-4" /> Save Write-up</Button></div> : null}<div className="grid gap-3">{writeUps.map((writeUp) => <article key={writeUp.id} className="flex flex-col gap-3 rounded-xl border border-forest-900/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-extrabold">{writeUp.title}</h2><p className="mt-1 text-xs text-charcoal/55">{writeUp.category} · {writeUp.date}</p></div><span className={`rounded-full px-3 py-1 text-xs font-extrabold ${writeUp.status === "Published" ? "bg-forest-50 text-forest-800" : "bg-amber-50 text-amber-800"}`}>{writeUp.status}</span></article>)}</div></div>; }

function AdminHeading({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) { return <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><h2 className="font-serif text-3xl font-semibold">{title}</h2><p className="mt-1 text-sm text-charcoal/65">{text}</p></div>{action}</div>; }


