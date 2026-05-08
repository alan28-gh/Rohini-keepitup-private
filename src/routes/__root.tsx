import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useLocation,
} from "@tanstack/react-router";

import {
  memo,
  useEffect,
} from "react";

import appCss from "../styles.css?url";

import { Butterflies } from "@/components/magical/Butterflies";
import { Particles } from "@/components/magical/Particles";
import { MusicPlayer } from "@/components/magical/MusicPlayer";
import { PageTransition } from "@/components/magical/PageTransition";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div
        className="
          glass
          rounded-3xl
          p-10
          text-center
          max-w-md
        "
      >
        <h1 className="text-7xl font-display text-shimmer">
          404
        </h1>

        <p className="mt-3 text-muted-foreground">
          This page floated away with a butterfly.
        </p>

        <Link
          to="/"
          className="btn-magical inline-block mt-6"
        >
          Go Home 💖
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  console.error(error);

  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div
        className="
          glass
          rounded-3xl
          p-10
          text-center
          max-w-md
        "
      >
        <h1 className="text-3xl font-display text-shimmer">
          Something Went Wrong ✨
        </h1>

        <p className="mt-3 text-sm text-muted-foreground break-words">
          {error.message}
        </p>

        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="btn-magical mt-6"
        >
          Try Again 💕
        </button>
      </div>
    </div>
  );
}

export const Route =
  createRootRouteWithContext<{
    queryClient: QueryClient;
  }>()({
    head: () => ({
      meta: [
        {
          charSet: "utf-8",
        },

        {
          name: "viewport",
          content:
            "width=device-width, initial-scale=1, viewport-fit=cover",
        },

        {
          title: "Happy Birthday Rohini 💖",
        },

        {
          name: "description",
          content:
            "A magical cinematic birthday surprise made with love.",
        },

        {
          name: "theme-color",
          content: "#ffd1e0",
        },
      ],

      links: [
        {
          rel: "stylesheet",
          href: appCss,
        },

        {
          rel: "preconnect",
          href: "https://fonts.googleapis.com",
        },

        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },

        {
          rel: "icon",
          href: "media/favicon.ico",
        },
      ],
    }),

    shellComponent: RootShell,

    component: RootComponent,

    notFoundComponent: NotFoundComponent,

    errorComponent: ErrorComponent,
  });

function RootShell({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.documentElement.style.scrollBehavior =
      "smooth";

    document.body.style.overscrollBehavior =
      "none";

    return () => {
      document.documentElement.style.scrollBehavior =
        "";
    };
  }, []);

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>

      <body
        className="
          antialiased
          overflow-x-hidden
          bg-magical
        "
        style={{
          WebkitFontSmoothing:
            "antialiased",

          MozOsxFontSmoothing:
            "grayscale",
        }}
      >
        {children}

        <Scripts />
      </body>
    </html>
  );
}

const MagicalBackground = memo(
  function MagicalBackground() {
    return (
      <>
        <Particles />
        <Butterflies />
      </>
    );
  }
);

function RootComponent() {
  const { queryClient } =
    Route.useRouteContext();

  const location = useLocation();

  useEffect(() => {
    const style =
      document.createElement("style");

    style.innerHTML = `
      *{
        -webkit-tap-highlight-color: transparent;
      }

      html,
      body{
        overflow-x:hidden;
        margin:0;
        padding:0;
      }

      #root{
        min-height:100vh;
      }

      video,
      img,
      svg{
        transform:translateZ(0);
        backface-visibility:hidden;
      }

      .glass{
        will-change:transform;
      }
    `;

    document.head.appendChild(style);

    return () => {
      style.remove();
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <div
        key={location.pathname}
        className="
          bg-magical
          min-h-screen
          relative
          overflow-hidden
        "
      >
        {/* Background */}
        <MagicalBackground />

        {/* Music */}
        <MusicPlayer />

        {/* Main Page */}
        <main
          className="
            relative
            z-10
            min-h-screen
          "
        >
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>

        {/* Glow Overlay */}
        <div
          className="
            pointer-events-none
            fixed
            inset-0
            z-[1]
            opacity-60
          "
          style={{
            background:
              "radial-gradient(circle at top, rgba(255,220,235,0.25), transparent 55%)",
          }}
        />
      </div>
    </QueryClientProvider>
  );
}