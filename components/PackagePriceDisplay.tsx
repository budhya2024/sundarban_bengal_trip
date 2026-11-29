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
      <div className="flex items-center gap-1.5 flex-wrap">
        <span
          className={
            size === "lg"
              ? "text-xs sm:text-sm text-muted-foreground font-medium"
              : "text-[11px] text-muted-foreground font-medium"
          }
        >
          Starting From
        </span>

        {savings > 0 && (
          <span
            className={`inline-flex items-center gap-1 rounded-[4px] border border-amber-300/80 bg-amber-50 dark:bg-amber-950/40 dark:border-amber-700/60 font-semibold text-amber-700 dark:text-amber-300 ${
              size === "lg"
                ? "px-2 py-0.5 text-[11px]"
                : "px-1.5 py-0.5 text-[10px]"
            }`}
          >
            <Tag className={size === "lg" ? "w-3 h-3" : "w-2.5 h-2.5"} />
            Save ₹{savings.toLocaleString("en-IN")}
          </span>
        )}
      </div>

      <div
        className={`flex items-baseline gap-1.5 ${
          size === "lg" ? "mt-1" : "mt-0.5"
        }`}
      >
        {originalPrice && (
          <span
            className={
              size === "lg"
                ? "text-sm md:text-base text-muted-foreground line-through"
                : "text-xs text-muted-foreground line-through"
            }
          >
            ₹{originalPrice}
          </span>
        )}
        <span
          className={
            priceClassName ||
            (size === "lg"
              ? "text-xl md:text-2xl font-bold text-foreground"
              : "text-base sm:text-lg font-bold text-emerald-700 dark:text-emerald-400")
          }
        >
          ₹{price}
        </span>
        <span
          className={
            size === "lg"
              ? "text-xs text-muted-foreground"
              : "text-[11px] text-muted-foreground"
          }
        >
          / person
        </span>
      </div>
    </div>
  );
};
