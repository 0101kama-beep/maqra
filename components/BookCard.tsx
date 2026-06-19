import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Book } from '../types/book';
import { Theme } from '../lib/theme';
import { ProgressRing } from './ProgressRing';

interface BookCardProps {
  book: Book;
  onPress: () => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onPress }) => {
  const progress = book.totalPages > 0 ? (book.currentPage / book.totalPages) * 100 : 0;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.container}>
        {book.coverImage ? (
          <Image
            source={{ uri: book.coverImage }}
            style={styles.coverImage}
            contentFit="cover"
            transition={300}
          />
        ) : (
          <View style={styles.coverPlaceholder}>
            <Text style={styles.placeholderText}>
              {book.title.substring(0, 2).toUpperCase()}
            </Text>
          </View>
        )}

        <View style={styles.detailsContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {book.title}
          </Text>
          <Text style={styles.author} numberOfLines={1}>
            {book.author}
          </Text>
          <Text style={styles.progressText}>
            Page {book.currentPage} of {book.totalPages}
          </Text>
          
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
          </View>
        </View>

        <View style={styles.progressRingWrapper}>
          <ProgressRing percentage={progress} size={44} strokeWidth={4} />
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.md,
    padding: Theme.spacing.md,
    marginVertical: Theme.spacing.sm,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    ...Theme.shadows.sm,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coverImage: {
    width: 60,
    height: 90,
    borderRadius: Theme.borderRadius.sm,
    backgroundColor: Theme.colors.surfaceAlt,
  },
  coverPlaceholder: {
    width: 60,
    height: 90,
    borderRadius: Theme.borderRadius.sm,
    backgroundColor: Theme.colors.primary, // Majorelle Blue base
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Theme.colors.secondary, // Terracotta highlight
  },
  placeholderText: {
    color: Theme.colors.textOnPrimary,
    fontWeight: 'bold',
    fontSize: Theme.typography.sizes.md,
    letterSpacing: 1,
  },
  detailsContainer: {
    flex: 1,
    marginLeft: Theme.spacing.md,
    justifyContent: 'center',
  },
  title: {
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
    color: Theme.colors.text,
    marginBottom: Theme.spacing.xs / 2,
  },
  author: {
    fontSize: Theme.typography.sizes.sm,
    color: Theme.colors.textMuted,
    marginBottom: Theme.spacing.sm,
  },
  progressText: {
    fontSize: Theme.typography.sizes.xs,
    color: Theme.colors.textLight,
    marginBottom: Theme.spacing.xs,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: Theme.colors.border,
    borderRadius: Theme.borderRadius.round,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Theme.colors.secondary, // Terracotta accent line
    borderRadius: Theme.borderRadius.round,
  },
  progressRingWrapper: {
    marginLeft: Theme.spacing.md,
  },
});
