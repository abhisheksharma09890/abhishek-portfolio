import { Hero } from '@/components/sections/Hero/Hero';
import { Experience } from '@/components/sections/Experience/Experience';
import { DataArc } from '@/components/sections/DataArc/DataArc';

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <Experience />
      <DataArc />
    </main>
  );
}
