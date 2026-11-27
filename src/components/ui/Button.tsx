import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "light" | "brass" | "sea" | "solid";

const variantClass: Record<Variant, string> = {
  light: "", // outline blanco 1px sobre foto
  brass: "btn-brass", // latón sobre arena
  sea: "btn-sea",
  solid: "btn-solid",
};

type BaseProps = { variant?: Variant; children: ReactNode; className?: string; arrow?: boolean };

export function ButtonLink({
  href,
  variant = "light",
  children,
  className = "",
  arrow = true,
  ...rest
}: BaseProps & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  const external = href.startsWith("http");
  const cls = `btn ${variantClass[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <span className="btn-arrow" aria-hidden />}
    </>
  );
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

export function Button({
  variant = "light",
  children,
  className = "",
  arrow = true,
  ...rest
}: BaseProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={`btn ${variantClass[variant]} ${className}`} {...rest}>
      <span>{children}</span>
      {arrow && <span className="btn-arrow" aria-hidden />}
    </button>
  );
}

export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  if (href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:"))
    return (
      <a
        href={href}
        className={`link-brass ${className}`}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  return (
    <Link href={href} className={`link-brass ${className}`}>
      {children}
    </Link>
  );
}
