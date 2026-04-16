import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenProps = {
  children: React.ReactNode;
};

export default function Screen({ children }: ScreenProps) {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'right', 'left', 'bottom']}>
      <View style={styles.body}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0B0B0B', // 🔥 DARK MODE REAL
  },
  body: {
    flex: 1,
    paddingHorizontal: 16, // 🔥 mejor que padding general
    backgroundColor: '#0B0B0B', // 🔥 evita parches blancos
  },
});