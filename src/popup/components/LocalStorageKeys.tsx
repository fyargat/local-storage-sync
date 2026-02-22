import { useEffect, useState, useCallback } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';

interface LocalStorageKeysProps {
  tabId?: number;
  selectedKeys: string[];
  onSelectedKeysChange: (keys: string[]) => void;
}

export function LocalStorageKeys({
  tabId,
  selectedKeys,
  onSelectedKeysChange,
}: LocalStorageKeysProps) {
  const [keys, setKeys] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadKeys = useCallback(async () => {
    if (!tabId) return;

    try {
      setLoading(true);
      setError(null);
      const response = await chrome.tabs.sendMessage(tabId, {
        action: 'getLocalStorageKeys',
      });
      setKeys(response?.keys || []);
    } catch (err) {
      // Пытаемся внедрить content script
      try {
        await chrome.scripting.executeScript({
          target: { tabId },
          files: ['src/content/content.ts'],
        });
        const response = await chrome.tabs.sendMessage(tabId, {
          action: 'getLocalStorageKeys',
        });
        setKeys(response?.keys || []);
      } catch (injectError) {
        setError('Не удалось получить доступ к localStorage');
        console.error('Ошибка:', injectError);
      }
    } finally {
      setLoading(false);
    }
  }, [tabId]);

  useEffect(() => {
    loadKeys();
  }, [loadKeys]);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onSelectedKeysChange([...keys]);
    } else {
      onSelectedKeysChange([]);
    }
  };

  const handleKeyToggle = (key: string, checked: boolean) => {
    if (checked) {
      onSelectedKeysChange([...selectedKeys, key]);
    } else {
      onSelectedKeysChange(selectedKeys.filter((k) => k !== key));
    }
  };

  const allSelected = keys.length > 0 && selectedKeys.length === keys.length;

  if (loading) {
    return (
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-muted-foreground">
            Ключи localStorage:
          </label>
        </div>
        <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-8 w-full animate-pulse bg-muted rounded" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (keys.length === 0) {
    return (
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-muted-foreground">
          Ключи localStorage:
        </label>
        <Card>
          <CardContent className="p-4">
            <div className="text-center text-sm text-muted-foreground py-4 bg-muted rounded-lg">
              localStorage пуст
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-muted-foreground">
          Ключи localStorage:
        </label>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="selectAll"
            checked={allSelected}
            onCheckedChange={handleSelectAll}
          />
          <Label htmlFor="selectAll" className="text-xs cursor-pointer">
            Выбрать все
          </Label>
        </div>
      </div>
      <Card>
        <CardContent className="p-0">
          <ScrollArea className="h-[200px]">
            <div className="divide-y">
              {keys.map((key) => (
                <div
                  key={key}
                  className="flex items-center px-3 py-2.5 hover:bg-accent transition-colors"
                >
                  <Checkbox
                    id={`key_${key}`}
                    checked={selectedKeys.includes(key)}
                    onCheckedChange={(checked) =>
                      handleKeyToggle(key, checked as boolean)
                    }
                    className="mr-2.5"
                  />
                  <Label
                    htmlFor={`key_${key}`}
                    className="text-sm cursor-pointer flex-1 break-all"
                  >
                    {key}
                  </Label>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
      {error && (
        <p className="text-xs text-destructive">{error}</p>
      )}
    </div>
  );
}
