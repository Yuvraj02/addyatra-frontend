import { THEME_STORAGE_KEY } from "@/lib/theme/theme";

/**
 * Inline boot script to apply the theme before paint and avoid flash.
 */
export function ThemeScript() {
  const script = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var t=localStorage.getItem(k);var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

  return (
    <script
      id="addyatra-theme-boot"
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}
