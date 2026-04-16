import React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  ImageBackground,
  Pressable,
} from 'react-native';
import Screen from '@/components/ui/Screen';
import BrandHeader from '@/components/ui/BrandHeader';
import MovieRow from '@/components/MovieRow';
import { useRouter } from 'expo-router';
import { movies } from '@/data/movies';

export default function Home() {
  const router = useRouter();

  const actionMovies = movies.filter(m => m.category === 'Acción');
  const dramaMovies = movies.filter(m => m.category === 'Drama');
  const comedyMovies = movies.filter(m => m.category === 'Comedia');

  const featured = movies[0];

  return (
    <Screen>
      <BrandHeader title="Inicio" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {/*  HERO REAL */}
        <View style={styles.heroContainer}>
          <ImageBackground
            source={{ uri: featured.image }}
            style={styles.heroImage}
            imageStyle={{ borderRadius: 12 }}
          >
            {/*  Overlay */}
            <View style={styles.overlay} />

            {/*  Contenido */}
            <View style={styles.heroContent}>
              <Text style={styles.heroTitle}>
                {featured.title}
              </Text>

              {/*  Info extra (detalle simple) */}
              <Text style={styles.heroSubtitle}>
                {featured.category} • Película destacada
              </Text>

              {/*  BOTONES */}
              <View style={styles.heroButtons}>
                <Pressable
                  onPress={() => router.push(`/movies/${featured.id}`)}
                  style={({ pressed }) => [
                    styles.playButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.playText}>▶ Play</Text>
                </Pressable>

                <Pressable
                  onPress={() => router.push('/movies')}
                  style={({ pressed }) => [
                    styles.secondaryButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.secondaryText}>Catálogo</Text>
                </Pressable>

                <Pressable
                  onPress={() => router.push('/categories')}
                  style={({ pressed }) => [
                    styles.secondaryButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.secondaryText}>Categorías</Text>
                </Pressable>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/*  FILAS */}
        <MovieRow title="Acción 💥" data={actionMovies} />
        <MovieRow title="Drama 🎭" data={dramaMovies} />
        <MovieRow title="Comedia 😂" data={comedyMovies} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 30,
  },

  //  HERO
  heroContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  heroImage: {
    height: 220,
    justifyContent: 'flex-end',
  },

  //  OVERLAY
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 12,
  },

  //  CONTENIDO
  heroContent: {
    padding: 16,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  heroSubtitle: {
    color: '#ccc',
    fontSize: 13,
    marginTop: 4,
    marginBottom: 10,
  },

  //  BOTONES
  heroButtons: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },

  playButton: {
    backgroundColor: '#E50914',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  playText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  secondaryButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  secondaryText: {
    color: '#fff',
    fontWeight: '500',
  },

  pressed: {
    opacity: 0.7,
  },
});