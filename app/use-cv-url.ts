import { useEffect, useState } from "react";
import type { Locale } from "./strings";

const downloads = "https://github.com/nathan2slime/cveu/releases/download/";
const latest = "https://api.github.com/repos/nathan2slime/cveu/releases/latest";

type Asset = { name: string; browser_download_url: string };

export function useCvUrl(locale: Locale) {
  const [assets, setAssets] = useState<Asset[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    async function loadRelease() {
      try {
        const response = await fetch(latest, { signal: controller.signal });
        if (!response.ok) return;
        const release = await response.json();
        if (Array.isArray(release.assets)) setAssets(release.assets);
      } catch {
        // O link da versão conhecida continua disponível sem a API do GitHub.
      }
    }
    loadRelease();
    return () => controller.abort();
  }, []);

  const prefix = `jhonathan-cv-${locale}-`;
  const pdf = assets.find(
    (asset) =>
      asset.name.startsWith(prefix) &&
      asset.name.endsWith(".pdf") &&
      asset.browser_download_url.startsWith(downloads),
  );
  return (
    pdf?.browser_download_url ??
    `${downloads}v1.4.1/${prefix}20260825-2141-v1.4.1.pdf`
  );
}
