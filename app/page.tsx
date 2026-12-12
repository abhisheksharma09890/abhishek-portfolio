import { Hero } from '@/components/sections/Hero/Hero';
import { Experience } from '@/components/sections/Experience/Experience';
import { DataArc } from '@/components/sections/DataArc/DataArc';
import { Roles } from '@/components/sections/Roles/Roles';
import { Cases } from '@/components/sections/Cases/Cases';
import { Projects } from '@/components/sections/Projects/Projects';
import { OffThePitch } from '@/components/sections/OffThePitch/OffThePitch';
import { Stillness } from '@/components/sections/Stillness/Stillness';
import { Contact } from '@/components/sections/Contact/Contact';
import { SiteNav } from '@/components/SiteNav';

export default function Page() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <Hero />
        <Experience />
        <DataArc />
        <Roles />
        <Cases />
        <Projects />
        <OffThePitch />
        <Stillness />
        <Contact />
      </main>
    </>
  );
}
