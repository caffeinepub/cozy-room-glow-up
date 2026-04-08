import { Outlet } from "@tanstack/react-router";

export default function Layout() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1 w-full max-w-[480px] mx-auto">
        <Outlet />
      </main>

      <footer className="w-full max-w-[480px] mx-auto py-6 px-4 text-center bg-muted/40 border-t border-border">
        <p className="text-xs text-muted-foreground">
          © {year}.{" "}
          <a
            href={utmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-foreground transition-smooth"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
