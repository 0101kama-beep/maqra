import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../lib/theme';
import { router } from 'expo-router';

export const Header: React.FC = () => {
  const handleProfilePress = () => {
    router.push('/profile');
  };

  return (
    <View style={styles.headerRow} accessible accessibilityRole="header" accessibilityLabel="Header with greeting and profile button">
      <View>
        <Text style={styles.greeting}>hello 👋</Text>
        <Text style={styles.subGreeting}>Let us complete today's reading goals.</Text>
      </View>
      <Pressable
        style={styles.profileButton}
        onPress={handleProfilePress}
        accessible
        accessibilityLabel="Open profile"
        accessibilityRole="button"
        android_ripple={{ color: Theme.colors.surfaceAlt }}
      >
        <Ionicons name="person-circle-outline" size={36} color={Theme.colors.primary} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Theme.spacing.lg,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  subGreeting: {
    fontSize: 14,
    color: Theme.colors.textMuted,
  },
  profileButton: {
    padding: 4,
  },
});

export default Header;
