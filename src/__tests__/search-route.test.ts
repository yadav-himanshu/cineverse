import { GET } from '@/app/api/movies/search/route';

test('returns 400 for invalid query', async () => {
  const res = await GET(
    new Request('http://localhost/api/movies/search?q=a')
  );
  expect(res.status).toBe(400);
});
