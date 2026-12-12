import { Hero } from '@/components/sections/Hero/Hero';
import { Experience } from '@/components/sections/Experience/Experience';
import { DataArc } from '@/components/sections/DataArc/DataArc';
import { Roles } from '@/components/sections/Roles/Roles';
import { Cases } from '@/components/sections/Cases/Cases';
import { Projects } from '@/components/sections/Projects/Projects';
import { OffThePitch } from '@/components/sections/OffThePitch/OffThePitch';
import { Stillness } from '@/components/sections/Stillness/Stillness';
import { Contact } from '@/components/sections/Contact/Contact';
import { Interlude } from '@/components/interludes/Interlude';
import { hush, orbit, signal } from '@/content/interludes';
import { SiteNav } from '@/components/SiteNav';

export default function Page() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <Hero />
        <Interlude
          scene="signal"
          copy={signal}
          screens={3.8}
          over={0.48}
          close={[0.74, 0.93]}
          end="#f4f3ef"
        />
        <Experience />
        <DataArc />
        <Interlude
          scene="orbit"
          copy={orbit}
          counter={orbit}
          screens={3.6}
          over={0.42}
          close={[0.78, 0.85]}
          end="#f7f6f3"
        />
        <Roles />
        <Cases />
        <Projects />
        <OffThePitch />
        <Interlude scene="hush" copy={hush} screens={3} over={0.5} close={[0.67, 0.75]} end="#f4f3ef" />
        <Stillness />
        <Contact />
      </main>
    </>
  );
}
