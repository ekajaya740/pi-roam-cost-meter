// The cost meter's texts people read, in English and German.

import { exactCost } from "./format.ts";
import { piRoamCostMeterPlugin } from "./plugin.ts";

export const messages = piRoamCostMeterPlugin.messages({
	en: {
		costTitle: "Cost",
		costLoading: "Session cost: loading",
		costName: (amount: number) => `Session cost: ${exactCost(amount)}`,
	},
	de: {
		costTitle: "Kosten",
		costLoading: "Kosten dieser Sitzung: wird geladen",
		costName: (amount: number) => `Kosten dieser Sitzung: ${exactCost(amount)}`,
	},
});
