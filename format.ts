// The cost as the meter shows it, short enough to sit at the top-left of the chat, and exact in its tooltip.

const exact = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	minimumFractionDigits: 2,
	maximumFractionDigits: 4,
});

/** Short cost for the meter. */
export function formatCost(amount: number): string {
	if (!Number.isFinite(amount) || amount <= 0) return "$0.00";
	if (amount < 0.01) return "<$0.01";
	if (amount < 1000) return `$${amount.toFixed(2)}`;
	if (amount < 1_000_000) return `$${(amount / 1000).toFixed(1)}k`;
	return `$${(amount / 1_000_000).toFixed(1)}M`;
}

/** The exact dollars for the meter's tooltip and accessible name. */
export function exactCost(amount: number): string {
	if (!Number.isFinite(amount) || amount <= 0) return "$0.00";
	return exact.format(amount);
}
