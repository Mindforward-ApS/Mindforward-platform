import { describe, expect, it } from "vitest";
import { safeNextPath } from "@/lib/safe-next";

describe("safeNextPath (open redirect guard)", () => {
  it("allows plain paths on our own site", () => {
    expect(safeNextPath("/plan")).toBe("/plan");
    expect(safeNextPath("/profil/anbefalinger")).toBe("/profil/anbefalinger");
  });
  it("allows a plain query from the website's buttons", () => {
    expect(safeNextPath("/koeb?plan=aar")).toBe("/koeb?plan=aar");
    expect(safeNextPath("/virksomhed/opret")).toBe("/virksomhed/opret");
  });
  it.each(["/koeb?next=https://evil.com", "/koeb?x=//evil.com", "/koeb#x", "/koeb?a=b c", "/?x=%2F%2Fevil.com"])("rejects a query with anything but plain words %j", (raw) => {
    expect(safeNextPath(raw)).toBeNull();
  });
  it.each(["//evil.com", "/\\evil.com", "/\t/evil.com", "/\n/evil.com", "https://evil.com", "/%5Cevil.com", "javascript:alert(1)", "", null, undefined])("rejects %j", (raw) => {
    expect(safeNextPath(raw as string | null | undefined)).toBeNull();
  });
  it("never resolves to another origin", () => {
    for (const raw of ["/plan", "/hjem", "/koeb?plan=aar"]) expect(new URL(safeNextPath(raw)!, "https://app.example").origin).toBe("https://app.example");
  });
});
