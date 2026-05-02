'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function SearchForm({
  initialQuery,
}: {
  initialQuery: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim().length < 2) return;

    router.push(`/?q=${encodeURIComponent(query.trim())}&page=1`);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative flex items-center w-full group"
    >
      <div className="absolute left-4 text-text-muted group-focus-within:text-brand transition-colors">
        <Search size={18} />
      </div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for movies, actors..."
        className="
          w-full
          bg-white/5
          border
          border-white/10
          rounded-2xl
          pl-12
          pr-32
          py-3.5
          text-sm
          text-white
          placeholder-text-muted
          focus:outline-none
          focus:border-brand/50
          focus:bg-white/[0.08]
          transition-all
          duration-300
          glass
        "
      />
      <div className="absolute right-2">
        <Button
          type="submit"
          size="sm"
          disabled={query.trim().length < 2}
          className="rounded-xl"
        >
          Search
        </Button>
      </div>
    </form>
  );
}
