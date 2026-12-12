import { Hero } from '@/components/sections/Hero/Hero';
import { Experience } from '@/components/sections/Experience/Experience';
import { DataArc } from '@/components/sections/DataArc/DataArc';
import { Roles } from '@/components/sections/Roles/Roles';
import { Cases } from '@/components/sections/Cases/Cases';

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <Experience />
      <DataArc />
      <Roles />
      <Cases />
    </main>
  );
}
