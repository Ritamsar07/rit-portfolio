import Link from "next/link";
import { site } from "@/content/site";
import { Arrow } from "@/components/ui/Arrow";

export function Footer() {
  return (
    <footer className="wrap footer mono">
      <Link href="/">© {site.copyrightYear} {site.name}</Link>
      <div>
        <a href={site.social.github} target="_blank" rel="noopener">GitHub <Arrow angle={-45} size={16} /></a>
        <a href={site.social.linkedin} target="_blank" rel="noopener">LinkedIn <Arrow angle={-45} size={16} /></a>
      </div>
      <a href="#main">Back to top <Arrow angle={-90} size={18} /></a>
    </footer>
  );
}
