import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export function Breadcrumbs({ current }: { current: string }) {
  return <nav aria-label="Breadcrumb" className="container-shell flex items-center gap-2 py-5 text-xs font-bold text-charcoal/55"><Link to="/" className="hover:text-forest-800">Home</Link><ChevronRight className="h-3.5 w-3.5" /><span className="text-forest-800">{current}</span></nav>;
}
