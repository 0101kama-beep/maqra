import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useBookStore } from '../store/useBookStore';
import { Theme } from '../lib/theme';
import { StatsCard } from '../components/StatsCard';

export default function ProfileScreen() {
  const { stats, profileImage, books } = useBookStore();

  const totalSessionsCount = books.reduce((acc, book) => acc + book.sessions.length, 0);
  const totalPagesRead = books.reduce((acc, book) => acc + book.currentPage, 0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      {/* Profile Info Card */}
      <View style={styles.profileCard}>
        <View style={styles.avatarWrapper}>
          {profileImage ? (
            <Image source={{ uri: profileImage }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Ionicons name="person" size={50} color={Theme.colors.textOnPrimary} />
            </View>
          )}
          <TouchableOpacity style={styles.cameraIconBtn}>
            <Ionicons name="camera" size={16} color={Theme.colors.textOnPrimary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.name}>Habib Al-Qari</Text>
        <Text style={styles.joinedText}>Reading companion since June 2026</Text>
      </View>

      {/* Stats Breakdown */}
      <Text style={styles.sectionTitle}>Performance Analytics</Text>
      
      <View style={styles.statsGrid}>
        <View style={styles.statsRow}>
          <StatsCard
            title="Current Streak"
            value={`${stats.streakDays} Days`}
            iconName="flame"
            accentColor={Theme.colors.secondary}
          />
          <StatsCard
            title="Total Time"
            value={`${stats.totalMinutes} mins`}
            iconName="time"
            accentColor={Theme.colors.primary}
          />
        </View>
        
        <View style={styles.statsRow}>
          <StatsCard
            title="Completed"
            value={`${stats.booksCompleted} Books`}
            iconName="checkmark-done"
            accentColor={Theme.colors.accent}
          />
          <StatsCard
            title="Pages Logged"
            value={`${totalPagesRead} Pages`}
            iconName="book"
            accentColor="#9333EA" // Purple accent for Pages
          />
        </View>

        <View style={styles.statsRow}>
          <StatsCard
            title="Active Sessions"
            value={`${totalSessionsCount}`}
            iconName="calendar"
            accentColor="#EAB308" // Gold/Yellow accent for Sessions
          />
          <View style={styles.emptyFlexItem} />
        </View>
      </View>

      {/* Reading Achievements Representation */}
      <Text style={styles.sectionTitle}>Achieved Medals</Text>
      <View style={styles.achievementsContainer}>
        <View style={styles.achievementBadge}>
          <View style={[styles.badgeIconBg, { backgroundColor: '#FEF3C7' }]}>
            <Ionicons name="trophy" size={24} color="#D97706" />
          </View>
          <Text style={styles.badgeName}>First Book</Text>
          <Text style={styles.badgeDesc}>Completed 1 book</Text>
        </View>

        <View style={styles.achievementBadge}>
          <View style={[styles.badgeIconBg, { backgroundColor: '#ECFDF5' }]}>
            <Ionicons name="trail-sign" size={24} color="#059669" />
          </View>
          <Text style={styles.badgeName}>Consistent</Text>
          <Text style={styles.badgeDesc}>5 days streak</Text>
        </View>

        <View style={styles.achievementBadge}>
          <View style={[styles.badgeIconBg, { backgroundColor: '#EFF6FF' }]}>
            <Ionicons name="hourglass" size={24} color="#2563EB" />
          </View>
          <Text style={styles.badgeName}>Marathoner</Text>
          <Text style={styles.badgeDesc}>Log 60+ mins</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  contentContainer: {
    padding: Theme.spacing.md,
  },
  profileCard: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.border,
    marginBottom: Theme.spacing.lg,
    ...Theme.shadows.md,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: Theme.spacing.md,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Theme.colors.secondary,
  },
  cameraIconBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Theme.colors.secondary,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Theme.colors.surface,
    ...Theme.shadows.sm,
  },
  name: {
    fontSize: Theme.typography.sizes.xl,
    fontWeight: 'bold',
    color: Theme.colors.text,
  },
  joinedText: {
    fontSize: Theme.typography.sizes.sm,
    color: Theme.colors.textMuted,
    marginTop: Theme.spacing.xs,
  },
  sectionTitle: {
    fontSize: Theme.typography.sizes.lg,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginTop: Theme.spacing.md,
    marginBottom: Theme.spacing.sm,
  },
  statsGrid: {
    marginBottom: Theme.spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
  },
  emptyFlexItem: {
    flex: 1,
  },
  achievementsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Theme.spacing.sm,
    marginBottom: Theme.spacing.xl,
  },
  achievementBadge: {
    flex: 1,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.border,
    ...Theme.shadows.sm,
  },
  badgeIconBg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Theme.spacing.sm,
  },
  badgeName: {
    fontSize: Theme.typography.sizes.xs,
    fontWeight: 'bold',
    color: Theme.colors.text,
    textAlign: 'center',
  },
  badgeDesc: {
    fontSize: Theme.typography.sizes.xs - 2,
    color: Theme.colors.textLight,
    textAlign: 'center',
    marginTop: 2,
  },
});
