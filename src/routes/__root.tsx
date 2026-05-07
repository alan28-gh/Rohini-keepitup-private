import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Butterflies } from "@/components/magical/Butterflies";
import { Particles } from "@/components/magical/Particles";
import { MusicPlayer } from "@/components/magical/MusicPlayer";
import { PageTransition } from "@/components/magical/PageTransition";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass rounded-3xl p-10 text-center max-w-md">
        <h1 className="text-7xl font-display text-shimmer">404</h1>
        <p className="mt-3 text-muted-foreground">This page floated away with a butterfly.</p>
        <Link to="/" className="btn-magical inline-block mt-6">Go home</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass rounded-3xl p-10 text-center max-w-md">
        <h1 className="text-2xl font-display">Something sparkled too hard</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="btn-magical mt-6">Try again</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=1" },
      { title: "Happy Birthday Rohini 💖" },
      { name: "description", content: "A magical, cinematic birthday surprise made just for you." },
      { name: "theme-color", content: "#ffd1e0" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="bg-magical min-h-screen relative">
        <Particles />
        <Butterflies />
        <MusicPlayer />
        <PageTransition>
          <Outlet />
        </PageTransition>
      </div>
    </QueryClientProvider>
  );
}
