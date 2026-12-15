// What the Playbook pages get from the server (Marco 2026-12-12): items already filtered to the user's job ("Min
// stilling") and everything ("Alle"). Same shape as content/playbook/*.json.
export interface PbItem {
  id: string; kind: string; t: string; d: string; area?: string;
  min?: number; prompt?: string; steps?: string[]; tip?: string; brug?: string; url?: string; meta?: string; date?: string; logo?: string;
}
export interface PbJob { stilling: string | null; branche: string | null; vaerktoej: string | null }
