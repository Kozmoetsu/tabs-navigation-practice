import React from 'react';
import { FlatList, Text, Pressable, StyleSheet } from 'react-native';
import Screen from '@/components/ui/Screen';
import { useRouter } from 'expo-router';

const categories = ['Acción', 'Drama', 'Comedia'];

export default function Categories() {
  const router = useRouter();

  return (
    <Screen>
      <FlatList
        data={categories}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/categories/${item}`)}
            style={styles.card}
          >
            <Text style={styles.text}>{item}</Text>
          </Pressable>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#222',
    padding: 16,
    margin: 10,
    borderRadius: 8,
  },
  text: { color: '#fff' },
});