/** Brand script logo image (navy). */
import { img } from "@/lib/images";

export function Logo({ className = "" }: { className?: string }) {
  return <img src={img.logo} alt="Solenne" className={`logo ${className}`.trim()} />;
}
