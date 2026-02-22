import {
  getLastUsedUrl,
  getSavedUrls,
  isValidUrl,
  saveLastUsedUrl,
  saveSavedUrls,
} from "@/lib/chrome-api";
import { useCallback, useEffect, useState } from "react";
import { ActionButton } from "./components/ActionButton";
import { useCurrentTab } from "./components/CurrentSite";
import { LocalStorageKeys } from "./components/LocalStorageKeys";
import { SavedUrlsList } from "./components/SavedUrlsList";
import { TargetUrlInput } from "./components/TargetUrlInput";

function App() {
  const { url: currentUrl, tabId, loading: tabLoading } = useCurrentTab();
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [targetUrl, setTargetUrl] = useState("");
  const [openInNewTab, setOpenInNewTab] = useState(false);
  const [savedUrls, setSavedUrls] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Загрузка сохранённых URL и последнего использованного URL
  useEffect(() => {
    async function loadData() {
      const [urls, lastUrl] = await Promise.all([
        getSavedUrls(),
        getLastUsedUrl(),
      ]);
      setSavedUrls(urls);
      if (lastUrl) {
        setTargetUrl(lastUrl);
      }
    }
    loadData();
  }, []);

  const handleSaveUrl = useCallback(async () => {
    const url = targetUrl.trim();
    if (!url) {
      setError("Введите URL");
      setTimeout(() => setError(null), 3000);
      return;
    }

    if (!isValidUrl(url)) {
      setError("Некорректный URL");
      setTimeout(() => setError(null), 3000);
      return;
    }

    if (savedUrls.includes(url)) {
      setError("URL уже сохранён");
      setTimeout(() => setError(null), 3000);
      return;
    }

    const newUrls = [...savedUrls, url];
    setSavedUrls(newUrls);
    await saveSavedUrls(newUrls);
  }, [targetUrl, savedUrls]);

  const handleDeleteUrl = useCallback(
    async (index: number) => {
      const newUrls = savedUrls.filter((_, i) => i !== index);
      setSavedUrls(newUrls);
      await saveSavedUrls(newUrls);
    },
    [savedUrls],
  );

  const handleSelectUrl = useCallback((url: string) => {
    setTargetUrl(url);
  }, []);

  const handleSaveLastUsedUrl = useCallback(async (url: string) => {
    await saveLastUsedUrl(url);
  }, []);

  const handleError = useCallback((message: string) => {
    setError(message);
    setTimeout(() => setError(null), 5000);
  }, []);

  return (
    <div className="min-h-[600px] w-[400px] p-4 space-y-4">
      <header className="mb-4">
        <h1 className="text-xl font-semibold text-primary">Copy-LS</h1>
        <p className="text-xs text-muted-foreground">
          Копирование localStorage между сайтами
        </p>
      </header>

      <main className="space-y-4">
        <LocalStorageKeys
          tabId={tabId}
          selectedKeys={selectedKeys}
          onSelectedKeysChange={setSelectedKeys}
        />

        <TargetUrlInput
          value={targetUrl}
          onChange={setTargetUrl}
          openInNewTab={openInNewTab}
          onOpenInNewTabChange={setOpenInNewTab}
          onSaveUrl={handleSaveUrl}
          error={error}
        />

        {savedUrls.length > 0 && (
          <SavedUrlsList
            savedUrls={savedUrls}
            onSelectUrl={handleSelectUrl}
            onDeleteUrl={handleDeleteUrl}
          />
        )}

        <ActionButton
          tabId={tabId}
          targetUrl={targetUrl}
          selectedKeys={selectedKeys}
          openInNewTab={openInNewTab}
          onSaveLastUsedUrl={handleSaveLastUsedUrl}
          onError={handleError}
        />
      </main>
    </div>
  );
}

export default App;
