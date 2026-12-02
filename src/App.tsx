import Nav from './components/Nav';
import Hero from './components/Hero';
import Diagnostico from './components/Diagnostico';
import Capp from './components/Capp';
import Harness from './components/Harness';
import Modelo from './components/Modelo';
import Propostas from './components/Propostas';
import Composicao from './components/Composicao';
import Faq from './components/Faq';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Diagnostico />
        <Capp />
        <Harness />
        <Modelo />
        <Propostas />
        <Composicao />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
