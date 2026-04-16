import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import Screen from '@/components/ui/Screen';
import { movies } from '@/data/movies';

export default function MovieDetail() {
  const { id } = useLocalSearchParams();

  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return <Text style={{ color: '#fff' }}>No encontrada</Text>;
  }

  return (
    <Screen>
      <View style={styles.container}>
        <Image source={{ uri: movie.image }} style={styles.image} />
        <Text style={styles.title}>{movie.title}</Text>
        <Text style={styles.category}>{movie.category}</Text>
         <Text style={{ color: '#aaa', marginTop: 5 }}>
  ⭐ {movie.rating} • {movie.year}
</Text>

<Text style={{ color: '#ddd', marginTop: 10 }}>
  {movie.description}
</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 20 },
  image: { width: 200, height: 300, borderRadius: 10 },
  title: { color: '#fff', fontSize: 20, marginTop: 10 },
  category: { color: '#aaa' },
});