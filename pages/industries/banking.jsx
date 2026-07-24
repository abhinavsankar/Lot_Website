import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function BankingRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/industries/bfsi');
  }, [router]);

  return null;
}
