import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface ActionButtonProps {
  tabId?: number;
  targetUrl: string;
  selectedKeys: string[];
  openInNewTab: boolean;
  onSaveLastUsedUrl: (url: string) => Promise<void>;
  onError: (message: string) => void;
}

export function ActionButton({
  tabId,
  targetUrl,
  selectedKeys,
  openInNewTab,
  onSaveLastUsedUrl,
  onError,
}: ActionButtonProps) {
  const [loading, setLoading] = useState(false);

  const isValidUrl = useCallback((url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }, []);

  const isDisabled = !targetUrl || !isValidUrl(targetUrl) || selectedKeys.length === 0;

  const handleClick = async () => {
    if (!tabId || !targetUrl || selectedKeys.length === 0) return;

    if (!isValidUrl(targetUrl)) {
      onError('Некорректный URL');
      return;
    }

    try {
      setLoading(true);

      // Получаем данные из localStorage
      const response = await chrome.tabs.sendMessage(tabId, {
        action: 'getLocalStorageData',
        keys: selectedKeys,
      });

      if (!response || !response.data) {
        throw new Error('Не удалось получить данные');
      }

      // Сохраняем последний использованный URL
      await onSaveLastUsedUrl(targetUrl);

      // Отправляем данные в background script для передачи на целевой сайт
      await chrome.runtime.sendMessage({
        action: 'copyData',
        targetUrl,
        data: response.data,
        sourceTabId: tabId,
        openInNewTab,
      });

      // Закрываем popup
      window.close();
    } catch (error) {
      onError('Ошибка копирования: ' + (error as Error).message);
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        onClick={handleClick}
        disabled={isDisabled || loading}
        className="w-full"
      >
        {loading ? 'Копирование...' : 'Копировать и перейти'}
      </Button>
      {!isDisabled && selectedKeys.length === 0 && (
        <Alert variant="destructive" className="mt-3">
          <AlertDescription className="text-sm">
            Выберите хотя бы один ключ
          </AlertDescription>
        </Alert>
      )}
    </>
  );
}
