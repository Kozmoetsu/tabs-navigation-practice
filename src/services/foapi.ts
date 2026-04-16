export async function getMovies() {
  try {
    const res = await fetch('https://foapi.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: `
          query {
            movies {
              id
              title
              image
            }
          }
        `,
      }),
    });

    const json = await res.json();

    if (!json.data || !json.data.movies) throw new Error('No data');

    return json.data.movies.map((item: any, index: number) => ({
      id: item.id?.toString() || index.toString(),
      title: item.title || 'Movie',
      image:
        item.image ||
        'https://via.placeholder.com/120x180',
    }));
  } catch (error) {
    console.log('Fallback activado 🚨');

    return [
      { id: '1', title: 'Batman', image: 'https://assets.dev-filo.dift.io/img/2022/02/02/unnamed_x84x.jpg_344325628.jpg' },
      { id: '2', title: 'Spiderman', image: 'https://cdn.marvel.com/content/2x/MilesPoster.jpg' },
      { id: '3', title: 'Avengers', image: 'https://i.pinimg.com/736x/74/1b/a4/741ba4ff031e1cf6de3c0f6433f3a440.jpg' },
      { id: '4', title: 'Joker', image: 'https://www.originalfilmart.com/cdn/shop/products/joker_2019_japanese_b2_original_film_art_600x.jpg?v=1601474883' },
    ];
  }
}