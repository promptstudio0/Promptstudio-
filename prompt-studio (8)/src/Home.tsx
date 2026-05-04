import Hero from './components/Hero';
import Categories from './components/Categories';
import FreePrompts from './components/FreePrompts';
import PremiumPrompts from './components/PremiumPrompts';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';

export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <WhyChooseUs />
      <FreePrompts />
      <PremiumPrompts />
      <Testimonials />
      <FAQ />
    </main>
  );
}
