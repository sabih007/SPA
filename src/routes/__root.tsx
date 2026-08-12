import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "sonner";
import { SiteContentProvider } from "@/lib/site-content";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-7xl font-medium text-ink">404</h1>
        <h2 className="mt-4 font-serif text-2xl text-ink">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This chapter doesn't exist yet. Let's take you back to the beginning.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-deep"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-4xl text-ink">Something went wrong</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {error.message || "An unexpected error occurred."}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => {
              reset();
              router.invalidate();
            }}
            className="inline-flex items-center justify-center rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-deep"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2.5 text-sm font-semibold text-ink hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Self Publication Agency | Professional Book Publishing Services" },
      { name: "description", content: "Publish your book globally with Self Publication Agency. Editing, cover design, formatting, distribution and bestseller marketing for authors." },
      { name: "author", content: "Self Publication Agency" },
      { name: "theme-color", content: "#0d9488" },
      { property: "og:site_name", content: "Self Publication Agency" },
      { property: "og:title", content: "Self Publication Agency | Professional Book Publishing Services" },
      { property: "og:description", content: "Publish your book globally with Self Publication Agency. Editing, cover design, formatting, distribution and bestseller marketing for authors." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Self Publication Agency | Professional Book Publishing Services" },
      { name: "twitter:description", content: "Publish your book globally with Self Publication Agency. Editing, cover design, formatting, distribution and bestseller marketing for authors." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f2a16fe0-bb2d-46c8-a6e8-387a86c0dcc9/id-preview-48e3f3af--713a7f1a-a7fa-446f-ab24-62a3999f613a.lovable.app-1784401430902.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f2a16fe0-bb2d-46c8-a6e8-387a86c0dcc9/id-preview-48e3f3af--713a7f1a-a7fa-446f-ab24-62a3999f613a.lovable.app-1784401430902.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Self Publication Agency",
          url: "/",
          description: "Global self-publishing agency for authors — editing, design, publishing, distribution and marketing.",
          sameAs: [],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <SiteContentProvider>
        <Outlet />
        <Toaster position="top-right" richColors />
      </SiteContentProvider>
    </QueryClientProvider>
  );
}
