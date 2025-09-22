import { Logo } from "@/components/icons";

export function Header() {
  return (
    <header className="p-4 border-b border-border bg-card/50 backdrop-blur-lg sticky top-0 z-10">
      <div className="container mx-auto flex items-center gap-3">
        <Logo className="h-7 w-7 text-primary" />
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          DriveWise Sentinel
        </h1>
      </div>
    </header>
  );
}
