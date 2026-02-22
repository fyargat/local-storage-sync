import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface CurrentSiteProps {
  url: string;
  loading?: boolean;
}

export function CurrentSite({ url, loading = false }: CurrentSiteProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-muted-foreground">
        Текущий сайт:
      </label>
      <Card>
        <CardContent className="p-2.5">
          {loading ? (
            <div className="h-5 w-full animate-pulse bg-muted rounded" />
          ) : (
            <div className="text-sm text-foreground break-all max-h-[60px] overflow-y-auto">
              {url || 'Не удалось определить'}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Хук для получения текущей вкладки
export function useCurrentTab() {
  const [url, setUrl] = useState<string>('');
  const [tabId, setTabId] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getCurrentTab() {
      try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab) {
          setUrl(tab.url || '');
          setTabId(tab.id);
        }
      } catch (error) {
        console.error('Ошибка получения текущей вкладки:', error);
      } finally {
        setLoading(false);
      }
    }

    getCurrentTab();
  }, []);

  return { url, tabId, loading };
}
