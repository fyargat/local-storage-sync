// Утилиты для работы с Chrome API

/**
 * Получение всех ключей localStorage из текущей вкладки
 */
export async function getLocalStorageKeys(tabId: number): Promise<string[]> {
  try {
    const response = await chrome.tabs.sendMessage(tabId, {
      action: 'getLocalStorageKeys',
    });
    return response?.keys || [];
  } catch (error) {
    console.error('Ошибка получения ключей localStorage:', error);
    return [];
  }
}

/**
 * Получение данных из localStorage по указанным ключам
 */
export async function getLocalStorageData(
  tabId: number,
  keys: string[]
): Promise<Record<string, string>> {
  try {
    const response = await chrome.tabs.sendMessage(tabId, {
      action: 'getLocalStorageData',
      keys,
    });
    return response?.data || {};
  } catch (error) {
    console.error('Ошибка получения данных localStorage:', error);
    return {};
  }
}

/**
 * Отправка данных в background script для копирования
 */
export async function copyDataToTarget({
  targetUrl,
  data,
  sourceTabId,
  openInNewTab,
}: {
  targetUrl: string;
  data: Record<string, string>;
  sourceTabId?: number;
  openInNewTab: boolean;
}): Promise<void> {
  await chrome.runtime.sendMessage({
    action: 'copyData',
    targetUrl,
    data,
    sourceTabId,
    openInNewTab,
  });
}

/**
 * Получение сохранённых URL из chrome.storage.local
 */
export async function getSavedUrls(): Promise<string[]> {
  try {
    const result = await chrome.storage.local.get(['savedUrls']);
    return (result.savedUrls as string[]) || [];
  } catch (error) {
    console.error('Ошибка загрузки сохранённых URL:', error);
    return [];
  }
}

/**
 * Сохранение URL в chrome.storage.local
 */
export async function saveSavedUrls(urls: string[]): Promise<void> {
  await chrome.storage.local.set({ savedUrls: urls });
}

/**
 * Получение последнего использованного URL
 */
export async function getLastUsedUrl(): Promise<string> {
  try {
    const result = await chrome.storage.local.get(['lastUsedUrl']);
    return (result.lastUsedUrl as string) || '';
  } catch (error) {
    console.error('Ошибка загрузки последнего URL:', error);
    return '';
  }
}

/**
 * Сохранение последнего использованного URL
 */
export async function saveLastUsedUrl(url: string): Promise<void> {
  await chrome.storage.local.set({ lastUsedUrl: url });
}

/**
 * Проверка валидности URL
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Нормализация URL (добавление протокола если отсутствует)
 */
export function normalizeUrl(url: string): string {
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.href;
  } catch {
    const parsedUrl = new URL('http://' + url);
    return parsedUrl.href;
  }
}

/**
 * Получение текущей вкладки
 */
export async function getCurrentTab(): Promise<chrome.tabs.Tab | undefined> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}
