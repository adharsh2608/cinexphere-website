import { IconAlert } from "./Icons";

/** Visible notice for content that is waiting for verified information from Cinexphere. */
export default function PlaceholderNote({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div role="note" className={`flex items-start gap-3 border border-charcoal px-5 py-4 text-sm text-silver ${className}`}>
      <IconAlert className="mt-0.5 flex-none text-white" />
      <div>{children}</div>
    </div>
  );
}
