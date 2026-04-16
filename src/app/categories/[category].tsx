import React from 'react';
import { Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import Screen from '@/components/ui/Screen';
import MovieRow from '@/components/MovieRow';
import { movies } from '@/data/movies';

export default function CategoryDetail() {
  const { category } = useLocalSearchParams();

  const filtered = movies.filter(m => m.category === category);

  return (
    <Screen>
      <Text style={{ color: '#fff', marginLeft: 16 }}>
        {category}
      </Text>

      <MovieRow title={`Películas`} data={filtered} />
    </Screen>
  );
}