import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import ContactForm from '@/components/ContactForm';
import LocationMap from '@/components/LocationMap';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Reviews />
      <ContactForm />
      <LocationMap />
    </main>
  );
}
