import { redirect } from "next/navigation";

// The old module list is gone (Marco 2026-12-11): courses live on Kurser.
export default function Page() {
  redirect("/forloeb");
}
