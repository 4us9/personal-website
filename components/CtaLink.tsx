type CtaLinkProps = {
  href: string;
  cta: string;
  variant?: "filled" | "outline" | "text";
  className?: string;
  children: React.ReactNode;
};

const variants = {
  filled: "rounded-full bg-sky-400 px-4 sm:px-6 py-3 font-semibold text-black hover:bg-sky-300",
  outline: "rounded-full border border-white/50 bg-black/40 px-4 sm:px-6 py-3 font-semibold text-white hover:border-sky-300 hover:text-sky-300",
  text: "py-1 text-sm font-medium text-white underline decoration-white/40 underline-offset-4 hover:text-sky-300 hover:decoration-sky-300",
};

export default function CtaLink({ href, cta, variant = "filled", className = "", children }: CtaLinkProps) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      data-cta={cta}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center justify-center transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
