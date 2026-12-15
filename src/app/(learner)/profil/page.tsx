import { redirect } from "next/navigation";

// /profil is an old alias for Indstillinger (FEJLLISTE 74: it gave a 404).
export default function Page() {
  redirect("/konto");
}
