import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';

export default function Layout({ children }) {
  const router = useRouter();

  // Scroll to top on path change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [router.asPath]);

  return (
    <>
      <Header />
      <main style={{ flex: 1 }}>
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
