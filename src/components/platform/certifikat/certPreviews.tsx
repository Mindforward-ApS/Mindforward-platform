import type { ReactNode } from "react";
import type { KursusJson } from "@/lib/schemas/kurser";
import { CertFit } from "./CertFit";
import { CertV7 } from "./CertV7";

// The approved certificate (V7 "Bevis") for each course with the learner's name (Marco 2026-12-11). Date, score and
// ID come once the platform issues it. Shared by Præstationer and Certifikater, so both show the same certificate.
export function certPreviews(name: string, kurser: readonly KursusJson[]): Record<string, ReactNode> {
  return Object.fromEntries(
    kurser.map((k) => [
      k.slug,
      <CertFit key={k.slug}>
        <CertV7
          d={{
            name,
            course: k.title,
            level: `${k.modules.length} moduler`,
            skills: k.modules.slice(0, 4).map((m) => m.title),
            hours: `${Math.round(k.modules.flatMap((m) => m.lessons).reduce((s, l) => s + l.minutes, 0) / 60)} timer`,
            date: "—",
            id: "Låst",
            verifyUrl: "https://mindforward.dk",
            signer: "Marco Nielsen",
            signerTitle: "Stifter, Mindforward",
            score: "—",
            tasks: "—",
          }}
        />
      </CertFit>,
    ]),
  );
}
