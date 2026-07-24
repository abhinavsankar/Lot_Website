import '../src/index.css';
import '../src/App.css';
import Layout from '../src/components/Layout';

export default function MyApp({ Component, pageProps }) {
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}
