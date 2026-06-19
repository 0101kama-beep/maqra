import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState, useEffect, useRef } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Animated,
  Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Header } from '../components/Header';
import { BookCard } from '../components/BookCard';
import { StatsCard } from '../components/StatsCard';
import { Theme } from '../lib/theme';
import { useBookStore } from '../store/useBookStore';

type FilterType = 'all' | 'reading' | 'to-read' | 'completed';

export default function DashboardScreen() {
  const { books, stats } = useBookStore();
  const booksReading = books.filter((b) => b.status === 'reading').length;
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredBooks = books.filter((book) => {
    if (filter === 'all') return true;
    return book.status === filter;
  });

  const handleBookPress = (bookId: string) => {
    router.push({ pathname: '/details', params: { id: bookId } });
  };

  // FAB pulsing animation
  const scaleAnim = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.quad),
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.quad),
        }),
      ])
    ).start();
  }, []);

  return (
    <LinearGradient
      colors={[Theme.colors.surfaceAlt, Theme.colors.background]}
      style={styles.gradient}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Header />

        {/* Stats Overview */}
        <View style={styles.statsContainer}>
          {/* Reading */}
          <StatsCard
            title="Reading"
            value={`${booksReading} Books`}
            iconName="book-outline"
            accentColor={Theme.colors.primary}
          />
          {/* Finished */}
          <StatsCard
            title="Finished"
            value={`${stats.booksCompleted ?? 0} Books`}
            iconName="checkmark-done-circle-outline"
            accentColor={Theme.colors.accent}
          />
          {/* Streak */}
          <StatsCard
            title="Streak"
            value={`${stats.streakDays ?? 0} Days`}
            iconName="flame-outline"
            accentColor={Theme.colors.secondary}
          />
        </View>

        {/* Filter Tabs */}
        <View style={styles.tabsContainer}>
          {(['all', 'reading', 'to-read', 'completed'] as FilterType[]).map((tab) => {
            const isActive = filter === tab;
            const label = tab === 'to-read' ? 'To Read' : tab.charAt(0).toUpperCase() + tab.slice(1);
            return (
              <Pressable
                key={tab}
                style={[styles.tabButton, isActive && styles.activeTabButton]}
                onPress={() => setFilter(tab)}
                accessibilityRole="button"
                accessibilityState={isActive ? { selected: true } : {}}
              >
                <Text style={[styles.tabLabel, isActive && styles.activeTabLabel]}>{label}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Books List Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Library</Text>
          <Text style={styles.sectionSubtitle}>{filteredBooks.length} books found</Text>
        </View>
        {filteredBooks.length > 0 ? (
          filteredBooks.map((item) => (
            <BookCard key={item.id} book={item} onPress={() => handleBookPress(item.id)} />
          ))
        ) : (
          <View style={styles.emptyContainer} accessible accessibilityLabel="Empty library placeholder">
            <Ionicons name="book-outline" size={48} color={Theme.colors.textLight} />
            <Text style={styles.emptyText}>No books in this category yet.</Text>
            <Text style={styles.emptySubText}>Add new books to start tracking your reading journey.</Text>
          </View>
        )}

        {/* Floating Add Book Button with animation */}
        <Animated.View style={[styles.fab, { transform: [{ scale: scaleAnim }] }]}>
          <Pressable
            onPress={() => {
              useBookStore.getState().addBook('Moroccan Wonders', 'Tariq Ben Ziad', 220);
            }}
            accessibilityLabel="Add random demo book"
            accessibilityRole="button"
          >
            <Ionicons name="add" size={24} color={Theme.colors.textOnPrimary} />
          </Pressable>
        </Animated.View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  contentContainer: {
    padding: Theme.spacing.md,
    paddingBottom: Theme.spacing.xxl + 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.lg,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: Theme.colors.surfaceAlt,
    borderRadius: Theme.borderRadius.md,
    padding: 4,
    marginBottom: Theme.spacing.lg,
  },
  tabButton: {
    flex: 1,
    paddingVertical: Theme.spacing.sm,
    alignItems: 'center',
    borderRadius: Theme.borderRadius.sm,
  },
  activeTabButton: {
    backgroundColor: Theme.colors.surface,
    ...Theme.shadows.sm,
  },
  tabLabel: {
    fontSize: Theme.typography.sizes.xs,
    fontWeight: '600',
    color: Theme.colors.textMuted,
  },
  activeTabLabel: {
    color: Theme.colors.primary,
    fontWeight: 'bold',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: Theme.spacing.sm,
  },
  sectionTitle: {
    fontSize: Theme.typography.sizes.lg,
    fontWeight: 'bold',
    color: Theme.colors.text,
  },
  sectionSubtitle: {
    fontSize: Theme.typography.sizes.xs,
    color: Theme.colors.textLight,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Theme.spacing.xxl,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    marginTop: Theme.spacing.md,
  },
  emptyText: {
    fontSize: Theme.typography.sizes.md,
    fontWeight: '600',
    color: Theme.colors.textMuted,
    marginTop: Theme.spacing.sm,
  },
  emptySubText: {
    fontSize: Theme.typography.sizes.xs,
    color: Theme.colors.textLight,
    textAlign: 'center',
    marginTop: Theme.spacing.xs,
    paddingHorizontal: Theme.spacing.xl,
  },
  fab: {
    position: 'absolute',
    bottom: Theme.spacing.xl,
    right: Theme.spacing.md,
    backgroundColor: Theme.colors.primary,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    ...Theme.shadows.md,
  },
});
