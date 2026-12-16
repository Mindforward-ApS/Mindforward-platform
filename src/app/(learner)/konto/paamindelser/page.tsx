import { redirect } from "next/navigation";

// The reminder setting lives under Indstillinger › Konto › Notifikationer (FEJLLISTE 74: this address gave a 404).
export default function Page() {
  redirect("/konto");
}
