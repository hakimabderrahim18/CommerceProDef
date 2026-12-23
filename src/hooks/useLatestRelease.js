import { useState, useEffect } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export function useLatestRelease() {
  const [release, setRelease] = useState({
    version: SITE_CONFIG.fallbackVersion,
    downloadUrl: SITE_CONFIG.fallbackDownloadUrl,
    fileName: `CommercePro-Setup-${SITE_CONFIG.fallbackVersion.replace(/^v/, '')}.exe`,
    sizeMB: '131',
    loading: true,
  });

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/repos/${SITE_CONFIG.githubRepo}/releases/latest`)
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API error');
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        const exeAsset = (data.assets || []).find((a) =>
          a.name?.toLowerCase().endsWith('.exe')
        );
        if (exeAsset?.browser_download_url) {
          setRelease({
            version: data.tag_name || SITE_CONFIG.fallbackVersion,
            downloadUrl: exeAsset.browser_download_url,
            fileName: exeAsset.name,
            sizeMB: exeAsset.size
              ? (exeAsset.size / (1024 * 1024)).toFixed(0)
              : '131',
            loading: false,
          });
        } else {
          setRelease((prev) => ({ ...prev, loading: false }));
        }
      })
      .catch(() => {
        if (active) setRelease((prev) => ({ ...prev, loading: false }));
      });

    return () => {
      active = false;
    };
  }, []);

  return release;
}
