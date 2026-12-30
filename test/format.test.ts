// The cost meter's short and exact formatting.
import assert from "node:assert/strict";
import { it } from "node:test";
import { exactCost, formatCost } from "../format.ts";

it("formats the meter's short cost", () => {
	assert.equal(formatCost(0), "$0.00");
	assert.equal(formatCost(0.004), "<$0.01");
	assert.equal(formatCost(0.07), "$0.07");
	assert.equal(formatCost(1234), "$1.2k");
});

it("formats the exact tooltip cost", () => {
	assert.equal(exactCost(0), "$0.00");
	assert.equal(exactCost(0.07), "$0.07");
	assert.equal(exactCost(0.0712), "$0.0712");
});
