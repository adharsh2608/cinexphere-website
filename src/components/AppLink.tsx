import Link from "next/link";
import type { ComponentProps } from "react";
import { IS_PREVIEW } from "@/lib/paths";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string; prefetch?: boolean };

/** Internal link. Uses next/link normally; a plain anchor in the static preview build. */
export default function AppLink({ href, prefetch, children, ...rest }: Props) {
  if (IS_PREVIEW) return <a href={href} {...rest}>{children}</a>;
  return <Link href={href} prefetch={prefetch} {...rest}>{children}</Link>;
}
