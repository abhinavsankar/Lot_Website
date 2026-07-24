import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function InsuranceRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/industries/bfsi');
  }, [router]);

  return null;
}
