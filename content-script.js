// @ts-check

import {
  STORAGE_ACTION,
  createStorageError,
  createStorageSuccess,
  isStorageArea,
  isStorageRequest
} from './app/storage-contract.js';

/**
 * @param {'localStorage' | 'sessionStorage'} storageArea
 */
function getStorageByArea(storageArea) {
  if (storageArea === 'localStorage') {
    return window.localStorage;
  }

  return window.sessionStorage;
}

/**
 * @param {'localStorage' | 'sessionStorage'} storageArea
 */
function readAllEntries(storageArea) {
  const storage = getStorageByArea(storageArea);
  /** @type {{ key: string; value: string }[]} */
  const items = [];

  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (!key) continue;
    items.push({ key, value: storage.getItem(key) ?? '' });
  }

  return items;
}

/**
 * @param {{ action: string; storageArea: 'localStorage' | 'sessionStorage' | null; payload: Record<string, unknown> }} request
 */
function handleRequest(request) {
  if (request.action === STORAGE_ACTION.PING) {
    return createStorageSuccess({
      ready: true,
      origin: location.origin
    });
  }

  if (!isStorageArea(request.storageArea)) {
    return createStorageError('Invalid storage area.');
  }

  try {
    const storageArea = request.storageArea;
    const storage = getStorageByArea(storageArea);

    switch (request.action) {
      case STORAGE_ACTION.GET_ALL:
        return createStorageSuccess({
          origin: location.origin,
          storageArea,
          items: readAllEntries(storageArea)
        });

      case STORAGE_ACTION.SET: {
        const key = typeof request.payload.key === 'string' ? request.payload.key : '';
        const value = typeof request.payload.value === 'string' ? request.payload.value : '';
        if (!key) {
          return createStorageError('Storage key is required.');
        }

        storage.setItem(key, value);
        return createStorageSuccess({
          origin: location.origin,
          storageArea,
          key,
          value
        });
      }

      case STORAGE_ACTION.REMOVE: {
        const key = typeof request.payload.key === 'string' ? request.payload.key : '';
        if (!key) {
          return createStorageError('Storage key is required.');
        }

        storage.removeItem(key);
        return createStorageSuccess({
          origin: location.origin,
          storageArea,
          key
        });
      }

      case STORAGE_ACTION.CLEAR:
        storage.clear();
        return createStorageSuccess({
          origin: location.origin,
          storageArea,
          cleared: true
        });

      default:
        return createStorageError('Unsupported storage action.');
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Storage operation failed.';
    return createStorageError(message);
  }
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!isStorageRequest(message)) {
    return false;
  }

  sendResponse(handleRequest(message));
  return true;
});
