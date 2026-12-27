import type { ReactNode } from "react";
import AppHeader from "@/components/layout/AppHeader";
import { getCurrentUser } from "@/lib/api";

type ProtectedLayoutProps = {
  children: ReactNode;
};

export default async function ProtectedLayout({
  children,
}: ProtectedLayoutProps) {
  const user = await getCurrentUser();

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
      >
        Aller au contenu principal
      </a>
      <AppHeader user={user} />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl flex-1 px-6 py-10"
      >
        {children}
      </main>

      <footer className="border-t border-outline px-6 py-5 text-sm text-muted">
        <div className="mx-auto max-w-7xl">
          © Abricot.co
        </div>
      </footer>
    </div>
  );
}