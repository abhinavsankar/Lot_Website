import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Home2() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/');
  }, [router]);

  return null;
}
