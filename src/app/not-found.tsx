import AppLink from "@/components/AppLink";
import { href } from "@/lib/paths";

export default function NotFound() {
  return (
    <section className="container-cx flex min-h-[80svh] flex-col justify-center pt-32 pb-20">
      <p className="t-label text-silver">Page not found</p>
      <h1 className="t-display mt-5 max-w-3xl">THIS ROOM IS QUIET.</h1>
      <p className="t-body mt-6 text-silver">The page you were looking for has moved or no longer exists.</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <AppLink href={href("/")} className="btn btn-primary">Return Home</AppLink>
        <AppLink href={href("/contact")} className="btn btn-secondary">Contact Our Team</AppLink>
      </div>
    </section>
  );
}
