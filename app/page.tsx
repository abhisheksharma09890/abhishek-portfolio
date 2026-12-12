import { Hero } from '@/components/sections/Hero/Hero';
import { Experience } from '@/components/sections/Experience/Experience';
import { DataArc } from '@/components/sections/DataArc/DataArc';
import { Roles } from '@/components/sections/Roles/Roles';

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <Experience />
      <DataArc />
      <Roles />
    </main>
  );
}
