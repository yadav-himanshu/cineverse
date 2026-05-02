import { notFound } from 'next/navigation';
import { getPersonDetails } from '@/services/tmdbService';
import PersonContent from './PersonContent';

interface PersonPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PersonPage({ params }: PersonPageProps) {
  const { id } = await params;
  const personId = Number(id);
  
  if (Number.isNaN(personId)) return notFound();

  try {
    const person = await getPersonDetails(personId);
    return <PersonContent person={person} />;
  } catch (error) {
    console.error('Error loading person:', error);
    return notFound();
  }
}
