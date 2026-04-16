export type Movie = {
  id: string;
  title: string;
  image: string;
  category: string;
  description: string;
  year: number;
  rating: number;
};

export const movies: Movie[] = [
  {
    id: '1',
    title: 'The Batman',
    image: 'https://preview.redd.it/the-batman-movie-poster-by-dan-mora-v0-w9acel58b0k81.jpg?width=1080&crop=smart&auto=webp&s=a576960ece727c867b7568ff6459fd6f2c9f162f',
    category: 'Acción',
    description: 'Batman investiga una red de corrupción en Gotham mientras enfrenta a un misterioso asesino.',
    year: 2022,
    rating: 8.2,
  },
  {
    id: '2',
    title: 'Spiderman: Into the Spider-Verse',
    image: 'https://cdn.marvel.com/content/2x/MilesPoster.jpg',
    category: 'Acción',
    description: 'Miles Morales descubre sus poderes y se une a otros Spider-Man de distintos universos.',
    year: 2018,
    rating: 8.4,
  },
  {
    id: '3',
    title: 'Joker',
    image: 'https://hips.hearstapps.com/hmg-prod/images/joker-poster-2-1567070106.jpg',
    category: 'Drama',
    description: 'Un comediante fallido cae en la locura y se transforma en el Joker.',
    year: 2019,
    rating: 8.3,
  },
  {
    id: '4',
    title: 'Superbad',
    image: 'https://www.movieposters.com/cdn/shop/products/df0a4dab07e028b9db874afd82054ca2_78a856f3-6fd1-4662-8c8c-4b299193ba05_1024x1024.jpg?v=1762496451',
    category: 'Comedia',
    description: 'Tres amigos viven una noche caótica antes de graduarse del colegio.',
    year: 2007,
    rating: 7.6,
  },
];