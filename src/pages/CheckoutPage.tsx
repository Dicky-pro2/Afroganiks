import { zodResolver } from "@hookform/resolvers/zod";
import { CreditCard, Truck } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "../components/ui/Button";
import { formatNaira } from "../data/catalog";
import { cartSubtotal, useCartStore } from "../stores/cart";

const schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  address: z.string().min(8),
  city: z.string().min(2),
});

type CheckoutForm = z.infer<typeof schema>;

export function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const subtotal = cartSubtotal(items);
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful } } = useForm<CheckoutForm>({ resolver: zodResolver(schema) });

  return (
    <section className="container-shell py-12">
      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">Checkout</p>
      <h1 className="mt-3 font-serif text-5xl font-semibold">Simple secure checkout</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <form onSubmit={handleSubmit(() => undefined)} className="rounded-2xl border border-forest-900/10 bg-white p-5 shadow-sm">
          <div className="mb-6 flex gap-3 text-sm font-extrabold">
            <span className="rounded-full bg-forest-800 px-3 py-1 text-white">1 Cart</span>
            <span>2 Customer</span>
            <span>3 Delivery</span>
            <span>4 Payment</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {(["fullName", "email", "phone", "city"] as const).map((field) => (
              <label key={field} className="grid gap-2 text-sm font-extrabold">
                {field === "fullName" ? "Full name" : field}
                <input {...register(field)} className="min-h-12 rounded-lg border border-forest-900/10 px-3 font-normal" />
                {errors[field] ? <span className="text-xs text-red-700">Required</span> : null}
              </label>
            ))}
            <label className="grid gap-2 text-sm font-extrabold md:col-span-2">
              Delivery address
              <textarea {...register("address")} rows={4} className="rounded-lg border border-forest-900/10 p-3 font-normal" />
              {errors.address ? <span className="text-xs text-red-700">Required</span> : null}
            </label>
          </div>
          {isSubmitSuccessful ? <p className="mt-4 rounded-lg bg-forest-50 p-3 text-sm font-bold text-forest-800">Checkout details validated. Paystack can be connected through the payment service layer.</p> : null}
          <Button type="submit" className="mt-6">Continue to Payment</Button>
        </form>
        <aside className="h-fit rounded-2xl border border-forest-900/10 bg-white p-5 shadow-sm">
          <h2 className="font-serif text-2xl font-semibold">Order Summary</h2>
          <div className="mt-4 grid gap-3">
            {items.length ? items.map((item) => (
              <div key={item.product.id} className="flex justify-between gap-3 text-sm">
                <span>{item.product.name} x {item.quantity}</span>
                <strong>{formatNaira(item.product.price * item.quantity)}</strong>
              </div>
            )) : <p className="text-sm text-charcoal/65">Your cart is empty.</p>}
          </div>
          <div className="mt-5 flex justify-between border-t border-forest-900/10 pt-4 font-extrabold">
            <span>Subtotal</span>
            <span>{formatNaira(subtotal)}</span>
          </div>
          <div className="mt-5 grid gap-3 text-sm text-charcoal/70">
            <span className="flex gap-2"><Truck className="h-5 w-5 text-forest-800" /> Delivery calculated after address confirmation.</span>
            <span className="flex gap-2"><CreditCard className="h-5 w-5 text-forest-800" /> No sensitive payment data stored in the frontend.</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
