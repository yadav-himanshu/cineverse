'use client';

import { motion } from 'framer-motion';
import { MapPin, Cake, Film } from 'lucide-react';
import MovieCard from '@/components/MovieCard';

interface PersonContentProps {
  person: any;
}

export default function PersonContent({ person }: PersonContentProps) {
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        
        {/* PROFILE SIDEBAR */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl overflow-hidden shadow-2xl border border-white/5 mb-8"
          >
            {person.profile_path ? (
              <img src={person.profile_path} alt={person.name} className="w-full h-auto" />
            ) : (
              <div className="aspect-[2/3] bg-bg-card flex items-center justify-center text-text-muted">
                No Image
              </div>
            )}
          </motion.div>

          <div className="space-y-6">
            <h1 className="text-3xl font-black text-white tracking-tight">{person.name}</h1>
            
            <div className="space-y-4">
              {person.birthday && (
                <div className="flex items-center gap-3 text-text-muted">
                  <Cake size={18} className="text-brand" />
                  <span className="text-sm">{person.birthday}</span>
                </div>
              )}
              {person.place_of_birth && (
                <div className="flex items-center gap-3 text-text-muted">
                  <MapPin size={18} className="text-brand" />
                  <span className="text-sm">{person.place_of_birth}</span>
                </div>
              )}
              <div className="flex items-center gap-3 text-text-muted">
                <Film size={18} className="text-brand" />
                <span className="text-sm">{person.movies.length} Known Credits</span>
              </div>
            </div>
          </div>
        </div>

        {/* CONTENT AREA */}
        <div className="lg:col-span-3 space-y-12">
          {person.biography && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Biography</h2>
              <p className="text-lg text-text-muted leading-relaxed whitespace-pre-line">
                {person.biography}
              </p>
            </section>
          )}

          <section>
             <h2 className="text-2xl font-bold text-white mb-8">Known For</h2>
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {person.movies.map((movie: any) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
             </div>
          </section>
        </div>
      </div>
    </main>
  );
}
