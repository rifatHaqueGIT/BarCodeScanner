import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = '@barcode_scan_history';
const MAX_HISTORY = 50;

/**
 * Save a scan result to history.
 * @param {{ barcode: string, name: string, brand: string, displayName: string }} scan
 */
export async function saveScan(scan) {
  try {
    const history = await getHistory();
    const entry = {
      ...scan,
      id: `${scan.barcode}_${Date.now()}`,
      timestamp: new Date().toISOString(),
    };

    // Remove duplicate barcodes (keep the latest)
    const filtered = history.filter((item) => item.barcode !== scan.barcode);
    const updated = [entry, ...filtered].slice(0, MAX_HISTORY);

    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return entry;
  } catch (error) {
    console.warn('Failed to save scan:', error);
    return null;
  }
}

/**
 * Get all saved scan history.
 * @returns {Promise<Array>}
 */
export async function getHistory() {
  try {
    const data = await AsyncStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.warn('Failed to load history:', error);
    return [];
  }
}

/**
 * Delete a single scan from history by its id.
 * @param {string} id
 */
export async function deleteScan(id) {
  try {
    const history = await getHistory();
    const updated = history.filter((item) => item.id !== id);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch (error) {
    console.warn('Failed to delete scan:', error);
  }
}

/**
 * Clear all scan history.
 */
export async function clearHistory() {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.warn('Failed to clear history:', error);
  }
}
