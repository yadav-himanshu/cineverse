import { mapMovieList } from '@/lib/mapper';

test('maps movie list correctly', () => {
  const result = mapMovieList(
    [{ id: 1, title: 'Test', poster_path: '/a.jpg' }],
    'https://img'
  );
  expect(result[0].poster_url).toBe('https://img/w500/a.jpg');
});
