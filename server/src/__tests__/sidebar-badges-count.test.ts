import { describe, expect, it } from "vitest";
import { computeInboxBadgeCount } from "../routes/sidebar-badges.js";

describe("computeInboxBadgeCount", () => {
  it("includes unread touched issues in the inbox total", () => {
    expect(
      computeInboxBadgeCount({
        failedRuns: 1,
        alertsCount: 2,
        joinRequestCount: 0,
        approvals: 4,
        unreadTouchedIssues: 5,
      }),
    ).toBe(12);
  });

  it("matches the prior total when unread touched issues are zero", () => {
    expect(
      computeInboxBadgeCount({
        failedRuns: 1,
        alertsCount: 1,
        joinRequestCount: 1,
        approvals: 1,
        unreadTouchedIssues: 0,
      }),
    ).toBe(4);
  });
});
