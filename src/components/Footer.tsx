import { profile } from "@/lib/data";
import { Mail } from "lucide-react";
import { Linkedin, Instagram } from "./BrandIcons";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <p className="text-xs text-muted">
          © {profile.name}. Built with Next.js & Tailwind.
        </p>
        <div className="flex items-center gap-3">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted transition-colors hover:text-foreground">
            <Linkedin size={18} />
          </a>
          <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-muted transition-colors hover:text-foreground">
            <Instagram size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-muted transition-colors hover:text-foreground">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
