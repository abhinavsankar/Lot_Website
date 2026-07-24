import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function CloudDevOps() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/advanced-data-analytics');
  }, [router]);

  return null;
}
