import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, Text, SafeAreaView, StatusBar, TouchableOpacity } from 'react-native';
import BarcodeScanner from './components/BarcodeScanner';
import ProductCard from './components/ProductCard';
import ScanHistory from './components/ScanHistory';
import { lookupBarcode } from './services/foodApi';
import { saveScan, getHistory, clearHistory } from './services/storage';
import { colors, spacing, typography, borderRadius } from './styles/theme';

// App screens
const SCREEN = {
  SCANNER: 'scanner',
  RESULT: 'result',
  HISTORY: 'history',
};

export default function App() {
  const [screen, setScreen] = useState(SCREEN.HISTORY);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  // Load history on mount
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const data = await getHistory();
    setHistory(data);
  };

  const handleBarCodeScanned = useCallback(async ({ type, data }) => {
    setScreen(SCREEN.RESULT);
    setLoading(true);
    setError(null);
    setProduct(null);

    try {
      const result = await lookupBarcode(data);
      setProduct(result);
      await saveScan(result);
      await loadHistory();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleScanAgain = () => {
    setProduct(null);
    setError(null);
    setLoading(false);
    setScreen(SCREEN.SCANNER);
  };

  const handleClearHistory = async () => {
    await clearHistory();
    setHistory([]);
  };

  const handleGoToHistory = () => {
    loadHistory();
    setScreen(SCREEN.HISTORY);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Top bar */}
      <View style={styles.topBar}>
        <Text style={styles.appTitle}>🔍 FoodScan</Text>
        {screen !== SCREEN.HISTORY && (
          <TouchableOpacity onPress={handleGoToHistory}>
            <Text style={styles.navLink}>History</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Screen content */}
      {screen === SCREEN.SCANNER && (
        <BarcodeScanner onScanned={handleBarCodeScanned} />
      )}

      {screen === SCREEN.RESULT && (
        <ProductCard
          product={product}
          loading={loading}
          error={error}
          onScanAgain={handleScanAgain}
        />
      )}

      {screen === SCREEN.HISTORY && (
        <ScanHistory
          history={history}
          onClearHistory={handleClearHistory}
          onScanAgain={handleScanAgain}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  appTitle: {
    ...typography.title,
    color: colors.textPrimary,
  },
  navLink: {
    ...typography.body,
    color: colors.primaryLight,
  },
});
