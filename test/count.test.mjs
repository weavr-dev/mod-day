import assert from "node:assert/strict";
import { test } from "node:test";
import { LONGEST, add, begin, clock, dayOf, states, sum } from "../count.js";

const at = (state, id = "1", agent = "an agent") => [{ id, name: "api", workspace: "shop", agent, state }];
/** One terminal through these states, each for so many milliseconds. */
function through(...steps) {
  const day = begin(0);
  steps.forEach(([state, passed], n) => add(day, states(at(state)), at(steps[n + 1]?.[0] ?? state), passed));
  return sum(day);
}

test("time counts for what the agent did in it", () => {
  const { worked, waited, times, agents } = through(["working", 30000], ["waiting", 20000], ["background", 10000], ["done", 50000]);
  assert.deepEqual([worked, waited, times, agents[0].finished], [40000, 20000, 1, 1]);
});

test("time that nobody saw is not counted", () => {
  const nothing = (day) => assert.deepEqual([sum(day).worked, sum(day).waited, sum(day).agents], [0, 0, []]);
  const working = states(at("working"));
  nothing(add(begin(0), working, at("working"), 8 * 3600000));
  nothing(add(begin(0), working, at("working"), LONGEST + 1));
  nothing(add(begin(0), working, at("working"), -5000));
  nothing(add(begin(0), {}, at("waiting"), 5000));
  nothing(add(begin(0), states(at("working", "1", null)), at("working", "1", null), 5000));
});

test("a terminal that is opened again under its name goes on in its line", () => {
  const day = begin(0);
  for (const id of ["1", "2"]) add(day, states(at("working", id)), at("working", id), 1000);
  assert.deepEqual(sum(day).agents.map((one) => one.worked), [2000]);
});

test("the busiest comes first, and the longest time is the measure of the bars", () => {
  const day = begin(0);
  const two = ["api", "logs"].map((name, n) => ({ id: name, name, workspace: "shop", agent: "an agent", state: n ? "waiting" : "working" }));
  add(day, { api: "working", logs: "waiting" }, two, 1000);
  add(day, { logs: "waiting" }, two, 4000);
  const { agents, longest } = sum(day);
  assert.deepEqual([agents.map((one) => one.name), longest], [["logs", "api"], 5000]);
  assert.equal(sum(undefined).longest, 1);
});

test("the day is the one on the clock of this computer", () => {
  assert.equal(dayOf(new Date(2026, 11, 5, 0, 30)), "2026-12-05");
  assert.equal(clock(new Date(2026, 11, 5, 0, 5)), "00:05");
});
