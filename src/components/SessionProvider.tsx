"use client";

import { useEffect } from "react";
import { SessionProvider as NextAuthSessionProvider, useSession } from "next-auth/react";
import { setCompte } from "@/lib/progress";

// Relie la progression au compte connecté (synchronisation avec D1).
function CompteSync() {
  const { data, status } = useSession();
  const id = status === "authenticated" ? (data.user?.id ?? null) : null;
  useEffect(() => {
    if (status !== "loading") setCompte(id);
  }, [id, status]);
  return null;
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextAuthSessionProvider>
      <CompteSync />
      {children}
    </NextAuthSessionProvider>
  );
}
