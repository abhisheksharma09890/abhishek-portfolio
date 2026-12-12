import type { Vars } from '@/components/ui';
import type { ProjectId } from '@/content/projects';
import s from './projects.module.css';

const Skyline = ({ id }: { id: string }) => (
  <svg viewBox="0 0 480 280" preserveAspectRatio="xMidYMid slice" className={s.fill}>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3E7CC9" />
        <stop offset="1" stopColor="#F6C98A" />
      </linearGradient>
    </defs>
    <rect width="480" height="280" fill={`url(#${id})`} />
    <circle cx="360" cy="120" r="26" fill="#FFE3A3" />
    <path
      d="M0 280V190h40v-50h36v70h30v-90h44v110h26v-60h40v40h30v-100h46v120h28v-70h38v50h34v-80h40v100h48V280z"
      fill="#1E2A3A"
    />
    <path
      d="M54 162h8v8h-8zM120 150h8v8h-8zM190 190h8v8h-8zM264 130h8v8h-8zM408 170h8v8h-8z"
      fill="#F2C14E"
    />
  </svg>
);

const art: Record<ProjectId, () => React.ReactNode> = {
  dinesight: () => (
    <div className={s.dine}>
      <div className={s.review}>
        <div className="flex justify-between text-[11px] text-muted">
          <span>Google review · example</span>
          <span className="tracking-[1px] text-[#B4690F]">★★★☆☆</span>
        </div>
        <p className="mt-1 text-[13.5px] leading-snug">
          “Lovely food, but we waited 40 minutes for a table.”
        </p>
      </div>
      <div className={s.draft}>
        <div className="font-mono text-[9.5px] text-[#B9B0F2]">AI DRAFT · WARM TONE</div>
        <p className={s.type}>Thank you! Sorry about the wait. We&apos;ve added a call-ahead list.</p>
      </div>
      <span className={s.approve}>Owner approved ✓</span>
    </div>
  ),
  'gman-dehazing': () => (
    <div className={s.fill}>
      <Skyline id="sky-a" />
      <div className={s.haze} />
      <div className={s.wipe}>
        <Skyline id="sky-b" />
      </div>
      <i className={s.wbar} />
      <span className={`${s.cap} left-5 bg-black/75 text-white`}>PSNR 28.19 dB</span>
      <span className={`${s.cap} right-5 bg-white/90`}>hazy → dehazed</span>
    </div>
  ),
  'paste-motion': () => (
    <div className={s.paste}>
      <div className="grid grid-cols-4 gap-2.5">
        <div className={s.cell}>
          <i className={s.spinner} />
        </div>
        <div className={s.cell}>
          {[0, 0.15, 0.3].map((d) => (
            <i key={d} className={s.ball} style={{ animationDelay: `${d}s` }} />
          ))}
        </div>
        <div className={s.cell}>
          <i className={s.blob} />
        </div>
        <div className={s.cell}>
          <i className={s.shim} />
        </div>
      </div>
      <div className={s.code}>
        <span>
          <em>&lt;div class=</em>
          <b>&quot;pm-orbit&quot;</b>
          <em>&gt;</em>
        </span>
        <span className={s.copyBtn}>Copy</span>
        <span className={s.copied}>Copied ✓</span>
      </div>
    </div>
  ),
  'nft-marketplace': () => (
    <div className={s.nft}>
      <div className="relative flex items-center justify-between">
        <i className={s.chain} />
        {[
          ['#101', 'linear-gradient(150deg,#5B4FB8,#8A7FD6)', '#fff'],
          ['#102', 'linear-gradient(150deg,#D9821E,#F6D9A0)', '#121212'],
          ['#103', 'linear-gradient(150deg,#2F6B4F,#4F9A76)', '#fff'],
          ['#104', '#121212', '#fff'],
        ].map(([t, background, color], i) => (
          <span key={t} className={s.hex} style={{ background, color, '--i': i } as Vars}>
            {t}
          </span>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between font-mono text-[10.5px]">
        <span>0x3f… → 0x9a… → 0xc1…</span>
        <span className="flex items-center gap-1.5">
          <svg className={s.eth} width="16" height="24" viewBox="0 0 16 24">
            <path d="M8 0 16 12 8 16 0 12Z" fill="#5B4FB8" />
            <path d="M8 18 16 13.5 8 24 0 13.5Z" fill="#8A7FD6" />
          </svg>
          ETH ⇄ token
        </span>
      </div>
    </div>
  ),
};

/** Looping illustrations of each build; the card text carries the facts. */
export const ProjectArt = ({ id }: { id: ProjectId }) => <div aria-hidden="true">{art[id]()}</div>;
