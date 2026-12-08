/**
 * Golden fixture smoke — pin shunshi-bazi-core@0.2.0.
 * Run: npm install && npm run smoke
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { getBaziChart } from "shunshi-bazi-core";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fixtures = JSON.parse(readFileSync(join(root, "tests/fixtures.json"), "utf8"));

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function approxEqual(a, b, eps = 0.05) {
  return Math.abs(a - b) <= eps;
}

assert(fixtures.engine === "shunshi-bazi-core", "fixture engine mismatch");
assert(fixtures.version === "0.2.0", "fixture version mismatch");
assert(fixtures.cases.length >= 15, `need ≥15 goldens, got ${fixtures.cases.length}`);

let passed = 0;
const selfDerived = [];
const external = [];

for (const c of fixtures.cases) {
  const result = getBaziChart(c.input);
  const detail = result.八字.柱位详细;
  const actual = {
    pillars: result.八字.四柱,
    dayMaster: result.八字.日主,
    shiShen: {
      year: detail.年柱.主星,
      month: detail.月柱.主星,
      day: detail.日柱.主星,
      hour: detail.时柱.主星,
    },
    dayunPrefix: result.八字.大运.slice(0, 3).map((d) => d.干支),
    trueSolarMinutes: result.真太阳时?.修正分钟,
  };

  assert(
    actual.pillars === c.expect.pillars,
    `${c.id}: pillars expected ${c.expect.pillars}, got ${actual.pillars}`,
  );
  assert(
    actual.dayMaster === c.expect.dayMaster,
    `${c.id}: dayMaster expected ${c.expect.dayMaster}, got ${actual.dayMaster}`,
  );
  assert(
    JSON.stringify(actual.shiShen) === JSON.stringify(c.expect.shiShen),
    `${c.id}: shiShen mismatch`,
  );
  assert(
    JSON.stringify(actual.dayunPrefix) === JSON.stringify(c.expect.dayunPrefix),
    `${c.id}: dayunPrefix mismatch`,
  );

  if (c.expect.trueSolarMinutes != null) {
    assert(
      approxEqual(actual.trueSolarMinutes, c.expect.trueSolarMinutes),
      `${c.id}: trueSolarMinutes expected ${c.expect.trueSolarMinutes}, got ${actual.trueSolarMinutes}`,
    );
  }

  if (c.externalExpect) {
    assert(
      actual.pillars === c.externalExpect.pillars,
      `${c.id}: external pillars drift`,
    );
    if (c.externalExpect.trueSolarMinutes != null) {
      assert(
        approxEqual(actual.trueSolarMinutes, c.externalExpect.trueSolarMinutes),
        `${c.id}: external trueSolarMinutes drift`,
      );
    }
    external.push(c.id);
  }

  if (c.source === "self-derived") selfDerived.push(c.id);
  passed += 1;
}

// Behavioral sanity: sect toggle flips day pillar on late 子时
const sect1 = fixtures.cases.find((c) => c.id === "zi-sect1-2330");
const sect2 = fixtures.cases.find((c) => c.id === "zi-sect2-2330");
assert(sect1 && sect2, "missing zi-sect fixtures");
assert(sect1.expect.pillars !== sect2.expect.pillars, "sect1/sect2 should differ");

// 立春 window: year pillar flips across boundary
const pre = fixtures.cases.find((c) => c.id === "pre-lipxuan-2000");
const post = fixtures.cases.find((c) => c.id === "post-lipxuan-2000");
assert(pre && post, "missing lipxuan fixtures");
assert(
  pre.expect.pillars.split(" ")[0] !== post.expect.pillars.split(" ")[0],
  "year pillar should change across 立春 2000",
);

console.log("smoke ok", {
  engine: fixtures.version,
  passed,
  externalChecked: external,
  selfDerivedCount: selfDerived.length,
  caveat: fixtures.caveat,
});
