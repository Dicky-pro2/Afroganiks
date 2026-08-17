import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin, Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "../components/ui/Button";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  subject: z.string().min(3),
  message: z.string().min(10),
});

type ContactForm = z.infer<typeof schema>;

export function ContactPage() {
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful } } = useForm<ContactForm>({ resolver: zodResolver(schema) });

  return (
    <section className="container-shell py-12">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">Contact</p>
          <h1 className="mt-3 font-serif text-5xl font-semibold">Talk to AfrOganiks</h1>
          <p className="mt-4 text-sm leading-7 text-charcoal/70">Send a message or use the official phone and email details.</p>
          <div className="mt-8 grid gap-4 text-sm">
            <span className="flex gap-3"><Phone className="h-5 w-5 text-forest-800" /> +234 810 705 7055</span>
            <span className="flex gap-3"><Mail className="h-5 w-5 text-forest-800" /> hello@afroganiks.com</span>
            <span className="flex gap-3"><MapPin className="h-5 w-5 text-forest-800" /> Orogwe, Owerri, Imo State, Nigeria</span>
          </div>
        </div>
        <form onSubmit={handleSubmit(() => undefined)} className="grid gap-4 rounded-2xl border border-forest-900/10 bg-white p-5 shadow-sm">
          {(["name", "email", "phone", "subject"] as const).map((field) => (
            <label key={field} className="grid gap-2 text-sm font-extrabold capitalize">
              {field}
              <input {...register(field)} className="min-h-12 rounded-lg border border-forest-900/10 px-3 font-normal outline-none focus:border-forest-700" />
              {errors[field] ? <span className="text-xs text-red-700">Please enter a valid {field}.</span> : null}
            </label>
          ))}
          <label className="grid gap-2 text-sm font-extrabold">
            Message
            <textarea {...register("message")} rows={5} className="rounded-lg border border-forest-900/10 p-3 font-normal outline-none focus:border-forest-700" />
            {errors.message ? <span className="text-xs text-red-700">Please enter a message.</span> : null}
          </label>
          {isSubmitSuccessful ? <p className="rounded-lg bg-forest-50 p-3 text-sm font-bold text-forest-800">Message validated. Connect an API endpoint to send it.</p> : null}
          <Button type="submit">Send Message</Button>
        </form>
      </div>
    </section>
  );
}
