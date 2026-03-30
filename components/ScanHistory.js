import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { colors, spacing, borderRadius, typography, shadows } from '../styles/theme';

export default function ScanHistory({ history, onClearHistory, onScanAgain }) {
  const handleCopyItem = async (item) => {
    await Clipboard.setStringAsync(item.displayName || item.name);
    Alert.alert('Copied!', `"${item.name}" copied to clipboard.`);
  };

  const handleClear = () => {
    Alert.alert(
      'Clear History',
      'Delete all saved scans?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: onClearHistory },
      ]
    );
  };

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      style={[styles.historyItem, index === 0 && styles.historyItemFirst]}
      onPress={() => handleCopyItem(item)}
      activeOpacity={0.7}
    >
      <View style={styles.historyItemContent}>
        <Text style={styles.historyName} numberOfLines={1}>
          {item.name}
        </Text>
        {item.brand ? (
          <Text style={styles.historyBrand} numberOfLines={1}>
            {item.brand}
          </Text>
        ) : null}
        <Text style={styles.historyBarcode}>
          {item.barcode} · {formatTime(item.timestamp)}
        </Text>
      </View>
      <View style={styles.copyIcon}>
        <Text style={styles.copyIconText}>📋</Text>
      </View>
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📦</Text>
      <Text style={styles.emptyTitle}>No scans yet</Text>
      <Text style={styles.emptyText}>
        Scan a barcode and your history will appear here
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Scan History</Text>
        {history.length > 0 && (
          <TouchableOpacity onPress={handleClear}>
            <Text style={styles.clearText}>Clear All</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Hint */}
      {history.length > 0 && (
        <Text style={styles.hint}>Tap any item to copy its name</Text>
      )}

      {/* List */}
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={history.length === 0 && styles.emptyList}
        showsVerticalScrollIndicator={false}
      />

      {/* Scan button */}
      <TouchableOpacity style={styles.scanButton} onPress={onScanAgain}>
        <Text style={styles.scanButtonText}>📷  Scan Barcode</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  headerTitle: {
    ...typography.title,
    color: colors.textPrimary,
  },
  clearText: {
    ...typography.body,
    color: colors.error,
  },
  hint: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  // List items
  historyItem: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  historyItemFirst: {
    borderColor: colors.primary + '30',
  },
  historyItemContent: {
    flex: 1,
    marginRight: spacing.md,
  },
  historyName: {
    ...typography.subtitle,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  historyBrand: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  historyBarcode: {
    ...typography.small,
    color: colors.textMuted,
  },
  copyIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyIconText: {
    fontSize: 18,
  },
  // Empty state
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl * 2,
  },
  emptyList: {
    flex: 1,
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: spacing.md,
    opacity: 0.6,
  },
  emptyTitle: {
    ...typography.title,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  emptyText: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
    maxWidth: 260,
  },
  // Scan button
  scanButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md + 2,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    marginVertical: spacing.md,
    ...shadows.button,
  },
  scanButtonText: {
    ...typography.subtitle,
    color: '#fff',
  },
});
