import { QuestionIcon } from "@phosphor-icons/react/dist/ssr";
import { OnboardingFrame } from "@/components/onboarding/frame";
import { FullScreen } from "@/components/placement/full-screen";
import { TrackPicker } from "@/components/placement/track-picker";
import { BrandIcon } from "@/components/ui/brand-icon";
import { PLACEMENT_TRACKS } from "@/lib/config/placement";
import { getMessages } from "@/lib/i18n";

// P4 (docs/01 § 4.1 step 2): pick the tool, in the onboarding frame (Marco 2026-12-12). "Ved ikke/flere" → ChatGPT
// track (can be changed later).
export default function PlacementPickPage() {
  const t = getMessages().placement;
  const tracks = [
    ...PLACEMENT_TRACKS.map((slug) => {
      const key = slug.toUpperCase() as keyof typeof t.tracks;
      return { slug, href: `/niveautest/${slug}`, title: t.tracks[key], sub: t.pick.trackHelp[key], icon: <BrandIcon brand={slug} size={36} /> };
    }),
    { slug: "ved-ikke", href: "/niveautest/chatgpt", title: t.pick.unsure, sub: t.pick.unsureHelp, icon: <QuestionIcon size={30} /> },
  ];
  return (
    <FullScreen>
      <OnboardingFrame pct={0} title="Find dit niveau" lead="Vælg dit AI-værktøj. 12 korte spørgsmål, ca. 5 minutter, ingen bruger.">
        <TrackPicker tracks={tracks} label={t.pick.chooseTrack} start="Start testen" />
        <p className="mt-[clamp(4px,1vh,16px)] text-[0.75rem] leading-snug text-web-muted">{t.pick.disclaimer}</p>
      </OnboardingFrame>
    </FullScreen>
  );
}
