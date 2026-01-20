import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  gradient?: boolean;
}

export function Card({
  className,
  children,
  title,
  description,
  gradient = false,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 overflow-hidden relative group transition-all hover:border-neutral-700",
        gradient && "hover:border-rose-500/30",
        className
      )}
      {...props}
    >
      {gradient && (
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      )}

      {(title || description) && (
        <div className="mb-6 relative z-10">
          {title && <h3 className="text-lg font-semibold text-neutral-200 mb-1">{title}</h3>}
          {description && <p className="text-sm text-neutral-400">{description}</p>}
        </div>
      )}

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
