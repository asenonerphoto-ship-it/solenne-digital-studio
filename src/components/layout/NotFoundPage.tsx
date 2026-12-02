/** 404 page shown for any unknown URL. */
import { Link } from "@tanstack/react-router";
import { notFoundCopy } from "@/data/site";

export function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-yellow px-4 text-cream">
      <div className="max-w-md text-center">
        <h1 className="display-xl">{notFoundCopy.title}</h1>
        <p className="mt-4 text-lg">{notFoundCopy.text}</p>
        <div className="mt-8">
          <Link to="/" className="inline-flex rounded-full bg-cream px-7 py-3.5 text-sm font-semibold uppercase text-navy">{notFoundCopy.cta}</Link>
        </div>
      </div>
    </div>
  );
}
