import { Suspense } from "react";
import { AuthMain } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";

async function Content({ searchParams }: { searchParams: Promise<{ fejl?: string; next?: string; error?: string }> }) {
  const sp = await searchParams;
  return <LoginForm error={sp.fejl ?? (sp.error ? "link" : undefined)} next={sp.next} />;
}

export default function LoginPage(props: PageProps<"/log-ind">) {
  return (
    <AuthMain>
      <Suspense>
        <Content searchParams={props.searchParams as Promise<{ fejl?: string; next?: string; error?: string }>} />
      </Suspense>
    </AuthMain>
  );
}
