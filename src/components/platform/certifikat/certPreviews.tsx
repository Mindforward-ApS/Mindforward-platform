import type { ReactNode } from "react";
import type { KursusJson } from "@/lib/schemas/kurser";
import { CertFit } from "./CertFit";
import { CertV7 } from "./CertV7";
import { getT } from "@/server/i18n/locale";
import { format } from "@/lib/i18n/client";

// The approved certificate (V7 "Bevis") for each course with the learner's name (Marco 2026-12-11). Date, score and
// ID come once the platform issues it. Shared by Præstationer and Certifikater, so both show the same certificate.
export async function certPreviews(name: string, kurser: readonly KursusJson[]): Promise<Record<string, ReactNode>> {
  const t = (await getT()).app.certificates;
  return Object.fromEntries(
    kurser.map((k) => [
      k.slug,
      <CertFit key={k.slug}>
        <CertV7
          d={{
            name,
            course: k.title,
            level: format(t.modules, { n: k.modules.length }),
            skills: k.modules.slice(0, 4).map((m) => m.title),
            hours: format(t.hours, { n: Math.round(k.modules.flatMap((m) => m.lessons).reduce((s, l) => s + l.minutes, 0) / 60) }),
            date: "—",
            id: t.idLocked,
            verifyUrl: "https://mindforward.dk",
            signer: "Marco Nielsen",
            signerTitle: t.signerTitle,
            score: "—",
            tasks: "—",
          }}
        />
      </CertFit>,
    ]),
  );
}
