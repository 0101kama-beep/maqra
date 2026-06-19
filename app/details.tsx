import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TouchableOpacity, TextInput, Alert } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useBookStore } from '../store/useBookStore';
import { useTimer } from '../hooks/useTimer';
import { Theme } from '../lib/theme';
import { ProgressRing } from '../components/ProgressRing';

export default function BookDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { books, updateProgress, addSession } = useBookStore();
  const book = books.find((b) => b.id === id);

  const { seconds, isActive, start, pause, reset } = useTimer();

  // Haptic feedback handlers for chronometer controls
  const handleStart = async () => {
    await Haptics.selectionAsync(); // Light/Selection feedback
    start();
  };

  const handlePause = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); // Medium Impact feedback
    pause();
  };

  const handleReset = async () => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); // Warning Notification feedback
    reset();
  };
  const [pagesReadInput, setPagesReadInput] = useState('');

  if (!book) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={48} color={Theme.colors.danger} />
        <Text style={styles.errorText}>Book not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const progress = book.totalPages > 0 ? (book.currentPage / book.totalPages) * 100 : 0;

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSaveSession = async () => {
  const pages = parseInt(pagesReadInput, 10);
  if (isNaN(pages) || pages <= 0) return;

  // Add session
  addSession(book.id, {
    durationSeconds: seconds,
    pagesRead: pages,
  });

  // Update book progress
  const newPage = Math.min(book.totalPages, book.currentPage + pages);
  updateProgress(book.id, newPage);

  // Celebrate if completed
  if (newPage >= book.totalPages) {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Congratulations!', 'You have finished the book!');
  } else {
    await Haptics.selectionAsync();
    Alert.alert('Session logged', `${pages} pages recorded.`);
  }

  // Clear input, keep timer running
  setPagesReadInput('');
};

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
      {/* Book Summary Card */}
      <View style={styles.headerCard}>
        <View style={styles.bookDetailsRow}>
          <View style={styles.coverPlaceholder}>
            <Text style={styles.placeholderText}>
              {book.title.substring(0, 2).toUpperCase()}
            </Text>
          </View>
          <View style={styles.metaContainer}>
            <Text style={styles.title}>{book.title}</Text>
            <Text style={styles.author}>by {book.author}</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{book.status.toUpperCase()}</Text>
            </View>
          </View>
        </View>

        <View style={styles.progressRow}>
          <View style={styles.progressTextContainer}>
            <Text style={styles.progressTitle}>Reading Progress</Text>
            <Text style={styles.progressSubtitle}>
              {book.currentPage} of {book.totalPages} pages ({Math.round(progress)}%)
            </Text>
          </View>
          <ProgressRing percentage={progress} size={50} strokeWidth={5} />
        </View>
      </View>

      {/* Chronometer Reading Session */}
      <View style={styles.timerCard}>
        <Text style={styles.timerHeader}>Start Reading Session</Text>
        <Text style={styles.timerClock}>{formatTime(seconds)}</Text>
        
        <View style={styles.timerControls}>
          {!isActive && (
            <Pressable style={[styles.controlBtn, styles.startBtn]} onPress={handleStart}>
              <Ionicons name="play" size={24} color={Theme.colors.surface} />
            </Pressable>
          )}
          {isActive && (
            <Pressable style={[styles.controlBtn, styles.pauseBtn]} onPress={handlePause}>
              <Ionicons name="pause" size={24} color={Theme.colors.surface} />
            </Pressable>
          )}
          <Pressable style={[styles.controlBtn, styles.resetBtn]} onPress={handleReset}>
            <Ionicons name="refresh" size={24} color={Theme.colors.text} />
          </Pressable>
        </View>

        {seconds > 0 && !isActive && (
          <View style={styles.saveSessionContainer}>
            <Text style={styles.saveLabel}>How many pages did you read?</Text>
            <View style={styles.saveInputRow}>
              <TextInput
                style={styles.pagesInput}
                keyboardType="number-pad"
                placeholder="Pages"
                value={pagesReadInput}
                onChangeText={setPagesReadInput}
              />
              <TouchableOpacity style={styles.saveBtn} onPress={handleSaveSession}>
                <Text style={styles.saveBtnText}>Log Session</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      {/* Reading History */}
      <Text style={styles.sectionTitle}>Reading History</Text>
      {book.sessions.length > 0 ? (
        book.sessions.map((session) => (
          <View key={session.id} style={styles.sessionItem}>
            <View style={styles.sessionHeaderRow}>
              <View style={styles.sessionMeta}>
                <Ionicons name="calendar-outline" size={16} color={Theme.colors.textMuted} />
                <Text style={styles.sessionDate}>
                  {new Date(session.date).toLocaleDateString()}
                </Text>
              </View>
              <Text style={styles.sessionPages}>+{session.pagesRead} pages</Text>
            </View>
            <Text style={styles.sessionDuration}>
              Duration: {Math.round(session.durationSeconds / 60)} mins
            </Text>
          </View>
        ))
      ) : (
        <View style={styles.emptyHistory}>
          <Text style={styles.emptyHistoryText}>No reading sessions logged yet.</Text>
        </View>
      )}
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Theme.colors.background,
  },
  errorText: {
    fontSize: Theme.typography.sizes.lg,
    color: Theme.colors.textMuted,
    marginTop: Theme.spacing.md,
  },
  backButton: {
    marginTop: Theme.spacing.lg,
    paddingVertical: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.lg,
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.borderRadius.md,
  },
  backButtonText: {
    color: Theme.colors.textOnPrimary,
    fontWeight: 'bold',
  },
  headerCard: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    marginBottom: Theme.spacing.lg,
    ...Theme.shadows.md,
  },
  bookDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  coverPlaceholder: {
    width: 80,
    height: 120,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Theme.colors.secondary,
  },
  placeholderText: {
    color: Theme.colors.textOnPrimary,
    fontWeight: 'bold',
    fontSize: Theme.typography.sizes.lg,
  },
  metaContainer: {
    flex: 1,
    marginLeft: Theme.spacing.lg,
  },
  title: {
    fontSize: Theme.typography.sizes.xl,
    fontWeight: 'bold',
    color: Theme.colors.text,
  },
  author: {
    fontSize: Theme.typography.sizes.md,
    color: Theme.colors.textMuted,
    marginTop: Theme.spacing.xs / 2,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: `${Theme.colors.accent}15`,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: Theme.borderRadius.sm,
    marginTop: Theme.spacing.md,
  },
  statusText: {
    fontSize: Theme.typography.sizes.xs - 2,
    fontWeight: 'bold',
    color: Theme.colors.accent,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
    paddingTop: Theme.spacing.md,
  },
  progressTextContainer: {
    flex: 1,
  },
  progressTitle: {
    fontSize: Theme.typography.sizes.sm,
    fontWeight: 'bold',
    color: Theme.colors.text,
  },
  progressSubtitle: {
    fontSize: Theme.typography.sizes.xs,
    color: Theme.colors.textMuted,
    marginTop: Theme.spacing.xs / 2,
  },
  timerCard: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
    ...Theme.shadows.md,
  },
  timerHeader: {
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
  },
  timerClock: {
    fontSize: 48,
    fontWeight: '300',
    color: Theme.colors.primary,
    fontVariant: ['tabular-nums'],
    marginVertical: Theme.spacing.md,
  },
  timerControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Theme.spacing.lg,
  },
  controlBtn: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    ...Theme.shadows.sm,
  },
  startBtn: {
    backgroundColor: Theme.colors.primary,
  },
  pauseBtn: {
    backgroundColor: Theme.colors.secondary,
  },
  resetBtn: {
    backgroundColor: Theme.colors.border,
  },
  saveSessionContainer: {
    width: '100%',
    marginTop: Theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
    paddingTop: Theme.spacing.md,
  },
  saveLabel: {
    fontSize: Theme.typography.sizes.xs,
    color: Theme.colors.textMuted,
    textAlign: 'center',
    marginBottom: Theme.spacing.sm,
  },
  saveInputRow: {
    flexDirection: 'row',
    gap: Theme.spacing.sm,
  },
  pagesInput: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: Theme.borderRadius.md,
    paddingHorizontal: Theme.spacing.md,
    height: 44,
  },
  saveBtn: {
    backgroundColor: Theme.colors.accent,
    borderRadius: Theme.borderRadius.md,
    paddingHorizontal: Theme.spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtnText: {
    color: Theme.colors.textOnPrimary,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: Theme.typography.sizes.lg,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.md,
  },
  sessionItem: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    marginVertical: Theme.spacing.xs,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  sessionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Theme.spacing.xs,
  },
  sessionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.xs,
  },
  sessionDate: {
    fontSize: Theme.typography.sizes.sm,
    color: Theme.colors.textMuted,
  },
  sessionPages: {
    fontSize: Theme.typography.sizes.sm,
    fontWeight: 'bold',
    color: Theme.colors.accent,
  },
  sessionDuration: {
    fontSize: Theme.typography.sizes.xs,
    color: Theme.colors.textLight,
  },
  emptyHistory: {
    padding: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.md,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    alignItems: 'center',
  },
  emptyHistoryText: {
    fontSize: Theme.typography.sizes.sm,
    color: Theme.colors.textLight,
  },
});
