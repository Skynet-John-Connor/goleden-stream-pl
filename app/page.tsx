import HeroSection from './components/01_hero';
import HookSection from './components/02_hook';
import CoreValueSection from './components/03_core-value';
import ServiceSection from './components/04_service';
import ProfileSection from './components/05_profile';
import ContactSection from './components/06_contact';

export default function Home() {
  return (
    <main>
      <section id="hero">
        <HeroSection />
      </section>
      <section id="hook">
        <HookSection />
      </section>
      <section id="core-value">
        <CoreValueSection />
      </section>
      <section id="services">
        <ServiceSection />
      </section>
      <section id="profile">
        <ProfileSection />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
    </main>
  );
}
