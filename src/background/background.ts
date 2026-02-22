// Обработка сообщений от popup
chrome.runtime.onMessage.addListener((message, _sender, _sendResponse) => {
  if (message.action === 'copyData') {
    handleCopyData(message);
  }
  return true;
});

// Обработка копирования данных
async function handleCopyData({
  targetUrl,
  data,
  sourceTabId,
  openInNewTab = true,
}: {
  targetUrl: string;
  data: Record<string, string>;
  sourceTabId?: number;
  openInNewTab: boolean;
}) {
  try {
    const normalizedUrl = normalizeUrl(targetUrl);

    // Сохраняем данные в chrome.storage.local для одноразовой передачи
    await chrome.storage.local.set({ copyls_pending_data: data });

    if (openInNewTab) {
      // Создаём новую вкладку
      await chrome.tabs.create({
        url: normalizedUrl,
        active: true,
        index: sourceTabId ? (await getTabIndex(sourceTabId)) + 1 : 0,
      });
    } else {
      // Переходим в текущей вкладке
      await chrome.tabs.update(sourceTabId, { url: normalizedUrl });
    }
  } catch (error) {
    console.error('Ошибка при копировании данных:', error);
  }
}

// Нормализация URL
function normalizeUrl(url: string): string {
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.href;
  } catch {
    const parsedUrl = new URL('http://' + url);
    return parsedUrl.href;
  }
}

// Получение индекса вкладки
async function getTabIndex(tabId: number): Promise<number> {
  const tab = await chrome.tabs.get(tabId);
  return tab.index;
}
