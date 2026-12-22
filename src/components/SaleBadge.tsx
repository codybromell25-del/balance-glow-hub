import BlackFridayBadge from "@/components/BlackFridayBadge";

/** Marker for the sale currently running. */
const SaleBadge = (props: { className?: string; size?: "sm" | "md" }) => <BlackFridayBadge label="Winter Sale" {...props} />;

export default SaleBadge;
