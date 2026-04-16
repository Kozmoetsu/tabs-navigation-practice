import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import Screen from '@/components/ui/Screen';
import MovieRow from '@/components/MovieRow';
import { movies } from '@/data/movies';

export default function MoviesScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Catálogo</Text>

      <ScrollView>
        <MovieRow title="Todas 🎬" data={movies} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: '#fff',
    fontSize: 22,
    marginLeft: 16,
    marginBottom: 10,
  },
});