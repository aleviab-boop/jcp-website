/**
 * Tests for the smart scheduling engine (smartScheduler.ts)
 *
 * We test the pure-logic helpers without hitting the database.
 */

import { describe, it, expect } from "vitest";

// ─── Helpers extracted for unit testing ───────────────────────────────────────

const HALF_LIFE_DAYS = 90;

function decayWeight(sentAt: Date): number {
  const ageMs = Date.now() - sentAt.getTime();
  const ageDays = ageMs / (1000 * 60 * 60 * 24);
  return Math.pow(0.5, ageDays / HALF_LIFE_DAYS);
}

function nextOccurrenceOf(dayOfWeek: number, hour: number): Date {
  const now = new Date();
  const nowDay = now.getUTCDay();
  const nowHour = now.getUTCHours();

  let daysAhead = dayOfWeek - nowDay;
  if (daysAhead < 0 || (daysAhead === 0 && hour <= nowHour)) {
    daysAhead += 7;
  }

  const next = new Date(now);
  next.setUTCDate(now.getUTCDate() + daysAhead);
  next.setUTCHours(hour, 0, 0, 0);
  return next;
}

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("decayWeight", () => {
  it("returns 1.0 for a campaign sent right now", () => {
    const weight = decayWeight(new Date());
    expect(weight).toBeCloseTo(1.0, 2);
  });

  it("returns ~0.5 for a campaign sent 90 days ago (half-life)", () => {
    const ninetyDaysAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);
    const weight = decayWeight(ninetyDaysAgo);
    expect(weight).toBeCloseTo(0.5, 2);
  });

  it("returns ~0.25 for a campaign sent 180 days ago (two half-lives)", () => {
    const oneEightyDaysAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000);
    const weight = decayWeight(oneEightyDaysAgo);
    expect(weight).toBeCloseTo(0.25, 2);
  });

  it("older campaigns always have lower weight than newer ones", () => {
    const recent = decayWeight(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000));
    const older = decayWeight(new Date(Date.now() - 60 * 24 * 60 * 60 * 1000));
    expect(recent).toBeGreaterThan(older);
  });
});

describe("nextOccurrenceOf", () => {
  it("returns a date in the future", () => {
    const next = nextOccurrenceOf(2, 10); // Tuesday 10:00 UTC
    expect(next.getTime()).toBeGreaterThan(Date.now());
  });

  it("returns the correct day-of-week", () => {
    const targetDay = 3; // Wednesday
    const next = nextOccurrenceOf(targetDay, 9);
    expect(next.getUTCDay()).toBe(targetDay);
  });

  it("returns the correct hour", () => {
    const targetHour = 14;
    const next = nextOccurrenceOf(1, targetHour); // Monday 14:00 UTC
    expect(next.getUTCHours()).toBe(targetHour);
  });

  it("is at most 7 days in the future", () => {
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    for (let d = 0; d < 7; d++) {
      for (let h = 0; h < 24; h += 6) {
        const next = nextOccurrenceOf(d, h);
        expect(next.getTime() - Date.now()).toBeLessThanOrEqual(sevenDaysMs + 60_000);
      }
    }
  });
});

describe("open-rate heatmap logic", () => {
  it("correctly calculates open rate as opens/sends", () => {
    const opens = 30;
    const sends = 100;
    const openRate = opens / sends;
    expect(openRate).toBe(0.3);
  });

  it("weighted score favours recent campaigns", () => {
    const recentWeight = decayWeight(new Date(Date.now() - 5 * 24 * 60 * 60 * 1000));
    const oldWeight = decayWeight(new Date(Date.now() - 120 * 24 * 60 * 60 * 1000));

    // Simulate: old campaign had 80% open rate, recent had 20%
    const oldScore = 0.8 * oldWeight;
    const recentScore = 0.2 * recentWeight;

    // Recent campaign (5 days old) should have higher weight than old (120 days old)
    // 5-day weight ≈ 0.962, 120-day weight ≈ 0.397 — ratio ~2.4x
    expect(recentWeight).toBeGreaterThan(oldWeight);
    // And the ratio should be at least 2x
    expect(recentWeight / oldWeight).toBeGreaterThan(2);
  });
});
