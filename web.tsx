// The cost meter on the page: a small chip at the top-left of the chat showing the session's running cost.

import type { SessionId } from "@earendil-works/pi-roam/v1";
import { defineFacet, Translations } from "@earendil-works/pi-roam/v1";
import { SessionSpend } from "@earendil-works/pi-roam/v1/sessions";
import { createPortal, pageHold, useHeld, useMessages } from "@earendil-works/pi-roam/v1/web";
import { useChatTarget, useMeterHost } from "./chat-target.ts";
import { formatCost } from "./format.ts";
import { messages } from "./messages.ts";
import styles from "./meter.module.css";

export default defineFacet((_host, self) => {
	pageHold(self, CostMeterHold);
	self.contribute(Translations, messages.translations);
});

/** The page hold: finds the chat pane and portals the meter into its top-left stack. */
function CostMeterHold() {
	const target = useChatTarget();
	const host = useMeterHost(target?.zone, "pi-roam-cost-meter");
	if (target === null || host === null) return null;
	return createPortal(<CostMeter session={target.session} />, host);
}

/** The session's cost, from the worker's live spend of every conversation (subagents included). */
function CostMeter({ session }: { readonly session: SessionId }) {
	const { t } = useMessages(messages);
	const hold = useHeld(SessionSpend, { session }, ["spend"]);
	// A reader without access, or a failed hold, sees no meter: the chat's own errors say what is wrong.
	if (hold.kind === "unavailable" || hold.kind === "failed") return null;
	const spend = hold.kind === "ready" ? hold.held.data.spend : null;
	const total = spend === null ? undefined : spend.conversations.reduce((sum, row) => sum + row.costs.total, 0);
	const name = total === undefined ? t("costLoading") : t("costName", total);
	return (
		<span className={styles.chip} data-pi-roam-cost-meter="" title={name}>
			<span className={styles.label}>{t("costTitle")}</span>
			<span className={styles.value} data-pi-roam-cost-meter-value="">
				{total === undefined ? "–" : formatCost(total)}
			</span>
		</span>
	);
}
