import { describe, expect, it } from "vitest";
import { avatarUrl } from "@/lib/avatar";
import { decodePhoto, MAX_PHOTO_BYTES, validatePhoto } from "@/server/account/photo";

// Profilbillede (Marco 2026-12-16: "Billedet bliver ikke gemt"): small images stored on User.image, served by URL.
const webp = Buffer.concat([Buffer.from("RIFF"), Buffer.from([0, 0, 0, 0]), Buffer.from("WEBPVP8 "), Buffer.alloc(32)]);
const dataUrl = (type: string, bytes: Buffer) => `data:${type};base64,${bytes.toString("base64")}`;

describe("profile photo", () => {
  it("accepts a small WebP/JPEG/PNG whose bytes match the type", () => {
    expect(validatePhoto(dataUrl("image/webp", webp)).ok).toBe(true);
    expect(validatePhoto(dataUrl("image/jpeg", Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2]))).ok).toBe(true);
    expect(decodePhoto(dataUrl("image/webp", webp))?.type).toBe("image/webp");
  });

  it("refuses other types, mismatched bytes and too large files", () => {
    expect(validatePhoto("data:image/svg+xml;base64,PHN2Zz4=")).toEqual({ ok: false, error: "INVALID" });
    expect(validatePhoto(dataUrl("image/png", webp))).toEqual({ ok: false, error: "INVALID" });
    expect(validatePhoto("https://example.test/a.png")).toEqual({ ok: false, error: "INVALID" });
    const big = Buffer.concat([webp, Buffer.alloc(MAX_PHOTO_BYTES)]);
    expect(validatePhoto(dataUrl("image/webp", big))).toEqual({ ok: false, error: "TOO_LARGE" });
  });

  it("pages get a short, versioned URL instead of the image data", () => {
    const a = avatarUrl({ id: "u1", image: dataUrl("image/webp", webp), email: "a@example.test" });
    const b = avatarUrl({ id: "u1", image: dataUrl("image/webp", Buffer.concat([webp, Buffer.from([1])])), email: "a@example.test" });
    expect(a).toMatch(/^\/api\/avatar\/u1\?v=\w+$/);
    expect(a).not.toBe(b);
    expect(avatarUrl({ id: "u1", image: null, email: "a@example.test" })).toBeNull();
    expect(avatarUrl({ id: "u1", image: "https://cdn.example.test/me.png", email: "a@example.test" })).toBe("https://cdn.example.test/me.png");
  });
});
