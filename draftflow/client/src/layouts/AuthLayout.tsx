import type { ReactNode } from "react";
import { FileText } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <div className="mx-auto grid min-h-screen w-full max-w-7xl lg:grid-cols-[1fr_0.9fr]">
        <section className="relative hidden border-r border-border bg-sidebar px-10 py-8 lg:flex lg:flex-col">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <FileText className="size-5" />
            </span>
            <span className="text-lg font-semibold">DraftFlow</span>
          </div>

          <div className="flex flex-1 items-center">
            <div className="max-w-xl">
              <p className="mb-5 text-sm font-medium uppercase text-muted-foreground">
                Collaborative writing workspace
              </p>
              <h1 className="text-6xl font-semibold leading-[0.95] tracking-normal text-sidebar-foreground">
                Draft, refine, and share living documents.
              </h1>
              <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">
                A focused editor and document hub for teams that want the polish of
                modern SaaS without losing the speed of simple writing.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-sm text-muted-foreground">
            <div className="rounded-md border border-border bg-background/40 p-4">
              Autosave
            </div>
            <div className="rounded-md border border-border bg-background/40 p-4">
              Sharing
            </div>
            <div className="rounded-md border border-border bg-background/40 p-4">
              Rich text
            </div>
          </div>
        </section>

        <section className="relative flex min-h-screen items-center justify-center px-5 py-10">
          <div className="absolute right-4 top-4">
            <ThemeToggle />
          </div>
          {children}
        </section>
      </div>
    </main>
  );
}
