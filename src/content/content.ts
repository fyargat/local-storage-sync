// Content script для доступа к localStorage
// Запускается с document_start для внедрения данных до загрузки страницы

// Проверяем, есть ли данные для установки в localStorage
chrome.storage.local.get(["copyls_pending_data"], (result) => {
  if (!result.copyls_pending_data) return;

  const data = result.copyls_pending_data;

  // Удаляем данные сразу после прочтения (одноразовое использование)
  chrome.storage.local.remove(["copyls_pending_data"]);

  // Устанавливаем данные в localStorage синхронно
  try {
    for (const [key, value] of Object.entries(data)) {
      localStorage.setItem(key, value);
    }
    console.log(
      "LocalStorage Sync: Данные установлены в localStorage",
      Object.keys(data).length + " ключей",
    );
  } catch (error) {
    console.error("LocalStorage Sync: Ошибка установки данных:", error);
  }
});

// Обработка сообщений от popup и background script
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.action === "getLocalStorageKeys") {
    handleGetKeys(sendResponse);
    return true;
  }

  if (message.action === "getLocalStorageData") {
    handleGetData(message.keys, sendResponse);
    return true;
  }

  if (message.action === "setLocalStorageData") {
    handleSetData(message.data);
    sendResponse({ success: true });
    return true;
  }

  return false;
});

// Получение всех ключей localStorage
function handleGetKeys(
  sendResponse: (response: { keys: string[]; error?: string }) => void,
) {
  try {
    const keys = Object.keys(localStorage);
    sendResponse({ keys });
  } catch (error) {
    console.error("Ошибка получения ключей localStorage:", error);
    sendResponse({ keys: [], error: (error as Error).message });
  }
}

// Получение данных по указанным ключам
function handleGetData(
  keys: string[],
  sendResponse: (response: {
    data: Record<string, string>;
    error?: string;
  }) => void,
) {
  try {
    const data: Record<string, string> = {};
    for (const key of keys) {
      const value = localStorage.getItem(key);
      if (value !== null) {
        data[key] = value;
      }
    }
    sendResponse({ data });
  } catch (error) {
    console.error("Ошибка получения данных localStorage:", error);
    sendResponse({ data: {}, error: (error as Error).message });
  }
}

// Установка данных в localStorage
function handleSetData(data: Record<string, string>) {
  try {
    for (const [key, value] of Object.entries(data)) {
      localStorage.setItem(key, value);
    }
    console.log(
      "LocalStorage Sync: Данные успешно установлены в localStorage",
      Object.keys(data).length + " ключей",
    );
  } catch (error) {
    console.error("Ошибка установки данных localStorage:", error);
  }
}
