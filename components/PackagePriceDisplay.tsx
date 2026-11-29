import { Tag } from "lucide-react";

interface PackagePriceDisplayProps {
  price?: string | null;
  originalPrice?: string | null;
  size?: "sm" | "lg";
  priceClassName?: string;
  className?: string;
}

export const PackagePriceDisplay = ({
  price,
  originalPrice,
  size = "sm",
  priceClassName,
  className = "",
}: PackagePriceDisplayProps) => {
  if (!price) return null;

  const numericPrice = Number(String(price).replace(/[^\d]/g, ""));
  const numericOrig = Number(String(originalPrice || "").replace(/[^\d]/g, ""));
  const savings =
    numericOrig > numericPrice && numericPrice > 0
      ? numericOrig - numericPrice
      : 0;

  return (
    <div className={className}>
      <div className="flex items-center gap-2 flex-wrap">
        <span
          className={
            size === "lg"
              ? "text-sm text-muted-foreground font-medium"
              : "text-xs text-muted-foreground font-medium"
          }
        >
          Starting From
        </span>

        {savings > 0 && (
          <span className="inline-flex items-center gap-1 rounded-[4px] border border-amber-300/80 bg-amber-50 dark:bg-amber-950/40 dark:border-amber-700/60 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
            <Tag className="w-3 h-3" />
            Save ₹{savings.toLocaleString("en-IN")}
          </span>
        )}
      </div>

      <div className="flex items-baseline gap-2 mt-1">
        {originalPrice && (
          <span
            className={
              size === "lg"
                ? "text-base md:text-lg text-muted-foreground line-through"
                : "text-sm text-muted-foreground line-through"
            }
          >
            ₹{originalPrice}
          </span>
        )}
        <span
          className={
            priceClassName ||
            (size === "lg"
              ? "text-2xl md:text-3xl font-bold text-foreground"
              : "text-xl font-bold text-emerald-700 dark:text-emerald-400")
          }
        >
          ₹{price}
        </span>
        <span className="text-xs text-muted-foreground">/ person</span>
      </div>
    </div>
  );
};
