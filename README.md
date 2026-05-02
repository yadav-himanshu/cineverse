# CineVerse | Premium TMDB Movie Explorer

CineVerse is a sophisticated movie discovery platform built with Next.js 15, TypeScript, and Tailwind CSS. It leverages the TMDB API to provide an immersive experience for exploring the world of cinema.

## ✨ Features

- **Premium UI/UX**: Modern dark-themed design with glassmorphism and smooth animations via Framer Motion.
- **Dynamic Discovery**: Explore "Trending Today", "Upcoming", and "Now Playing" movies with horizontal scrolling rows.
- **Advanced Explore**: Browse movies by genre with dedicated filtering and pagination.
- **Detailed Profiles**: Deep dive into movie metadata, cast profiles, and actor biographies.
- **Personal Watchlist**: Save your favorite movies to a persistent local watchlist.
- **Immersive Visuals**: High-quality backdrops, posters, and YouTube trailer integration.
- **Responsive Design**: Optimized for all devices, from mobile phones to large desktops.

## 🚀 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **API**: [TMDB API](https://www.themoviedb.org/documentation/api)

## 🛠️ Setup

1. **Clone the repository**
2. **Set up Environment Variables**:
   Create a `.env.local` file and add your TMDB Read Access Token:
   ```env
   TMDB_READ_ACCESS_TOKEN=your_token_here
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Run development server**:
   ```bash
   npm run dev
   ```

## 🧪 Testing

Run unit and component tests with Vitest:
```bash
npm run test
```

## 📝 License

Distributed under the MIT License.
