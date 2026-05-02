'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface Props {
  page: number;
  totalPages: number;
  query?: string;
}

export default function Pagination({ page, totalPages, query }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function goToPage(p: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', p.toString());
    
    // Determine the base path (home or explore)
    const pathname = window.location.pathname;
    router.push(`${pathname}?${params.toString()}`);
  }

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-6">
      <Button
        variant="secondary"
        onClick={() => goToPage(page - 1)}
        disabled={page <= 1}
        className="gap-2"
      >
        <ChevronLeft size={18} />
        Previous
      </Button>

      <div className="flex items-center gap-2">
        <span className="text-sm font-bold text-white bg-brand/10 w-10 h-10 flex items-center justify-center rounded-xl border border-brand/20">
          {page}
        </span>
        <span className="text-sm text-text-muted">of {totalPages}</span>
      </div>

      <Button
        variant="secondary"
        onClick={() => goToPage(page + 1)}
        disabled={page >= totalPages}
        className="gap-2"
      >
        Next
        <ChevronRight size={18} />
      </Button>
    </div>
  );
}
