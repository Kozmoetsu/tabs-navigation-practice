import React, { useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Pressable,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Movie } from '@/data/movies';

type Props = {
  title: string;
  data: Movie[];
};

function MovieCard({ item }: { item: Movie }) {
  const router = useRouter();
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.94,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPress={() => router.push(`/movies/${item.id}`)}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={styles.card}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <View>
          <Image source={{ uri: item.image }} style={styles.image} />

          {/* 🔥 Overlay sutil */}
          <View style={styles.imageOverlay} />
        </View>

        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

export default function MovieRow({ title, data }: Props) {
  // 🔥 Evita errores si no hay data
  if (!data || data.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.rowTitle}>{title}</Text>

      <FlatList
        data={data}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <MovieCard item={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
  },
  rowTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 16,
    marginBottom: 10,
  },
  list: {
    paddingLeft: 16,
  },
  card: {
    marginRight: 12,
  },
  image: {
    width: 120,
    height: 180,
    borderRadius: 10,
    backgroundColor: '#222',
  },
  title: {
    color: '#fff',
    fontSize: 12,
    marginTop: 6,
    width: 120,
  },
  imageOverlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: 'rgba(0,0,0,0.2)',
  borderRadius: 10,
},
});