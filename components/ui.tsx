import { ReactNode } from "react";

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-lg border border-term-border bg-term-panel/80 backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}

export function PanelHeader({
  children,
  dots = false,
}: {
  children: ReactNode;
  dots?: boolean;
}) {
  return (
    <div className="flex items-center justify-between border-b border-term-border px-4 py-3 sm:px-5">
      <p className="flex items-center gap-2 text-xs sm:text-sm text-term-green">
        <span className="text-term-muted">&gt;_</span> {children}
      </p>
      {dots && (
        <span className="hidden sm:flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-term-green/80" />
        </span>
      )}
    </div>
  );
}

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs sm:text-sm text-term-green mb-4">
      <span className="text-term-muted">&gt;_</span> {children}
    </p>
  );
}

export function TermButton({
  children,
  href,
  variant = "outline",
  className = "",
  onClick,
}: {
  children: ReactNode;
  href?: string;
  variant?: "solid" | "outline";
  className?: string;
  onClick?: () => void;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap";
  const styles =
    variant === "solid"
      ? "bg-term-green text-term-bg hover:bg-term-greenBright"
      : "border border-term-border2 text-term-text hover:border-term-green hover:text-term-green";

  const content = (
    <>
      <span className="text-term-muted">&gt;_</span>
      {children}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${base} ${styles} ${className}`}>
        {content}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={`${base} ${styles} ${className}`}>
      {content}
    </button>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-term-border2 bg-term-bg/60 px-2 py-1 text-[11px] text-term-muted">
      {children}
    </span>
  );
}
