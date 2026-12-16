import { redirect } from "next/navigation";

// Øvemiljø is retired (Marco 14/12 2026, docs/00 § 10n): learners practise in their own AI tool. Old links
// (/sandkasse/chatgpt, …?tekst=) land on Kurser.
export default function SandboxPage() {
  redirect("/forloeb");
}
