import { redirect } from "next/navigation";

// "Din plan" is gone (Marco 2026-12-11): the learning plan lives on the dashboard ("Din læringsplan").
export default function Page() {
  redirect("/hjem");
}
