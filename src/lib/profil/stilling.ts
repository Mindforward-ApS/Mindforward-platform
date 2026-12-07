// The learner's job title ("stilling"). greb stores no job title yet, so the preview uses one example profile for
// everyone (Marco 2026-12-06: "min profil er sat til Direktør, stadig admin også"). When the work profile gets a job
// title field, read it here instead; Playbook and the profile menu already go through this file.
export const STILLINGER = ["Direktør", "Sælger", "HR", "Kundeservice", "Økonomi"] as const;
export type Stilling = (typeof STILLINGER)[number];

export const minStilling = (): Stilling => "Direktør";
