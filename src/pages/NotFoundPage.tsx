import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export function NotFoundPage() {
  return (
    <section className="container-shell grid min-h-[55vh] place-items-center py-16 text-center">
      <div>
        <h1 className="font-serif text-5xl font-semibold">Page not found</h1>
        <p className="mt-3 text-charcoal/65">The page you opened is not available in this prototype.</p>
        <Link to="/"><Button className="mt-6">Return Home</Button></Link>
      </div>
    </section>
  );
}
