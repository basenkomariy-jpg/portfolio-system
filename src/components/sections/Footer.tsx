import { cacheLife } from "next/cache";
import { SocialLinks } from "@/components/SocialLinks";

export async function Footer() {
  "use cache";
  cacheLife("max");
  // Рік запамʼятовується під час збірки (публікації).
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="mt-section bg-surface px-4 py-3 md:px-8 md:py-8">
      <div className="mx-auto flex w-full max-w-page flex-col items-center gap-2 md:flex-row-reverse md:justify-between">
        <SocialLinks variant="circle" />
        <p className="font-body text-button text-text-muted">
          © {year} Mariia Basenko<span className="hidden md:inline"> · UI/UX Designer</span>
        </p>
      </div>
    </footer>
  );
}
