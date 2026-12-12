'use client';
import { memo, type ReactNode } from 'react';
import { store, zoneIds, zones, type ZoneId } from '@/content/experience';
import type { Vars } from '@/components/ui';
import s from './store.module.css';

export type View = 'store' | 'aisle' | 'planogram' | 'heat';

type BoxProps = {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  front: string;
  side: string;
  top: string;
  children?: ReactNode;
  className?: string;
  delay?: number;
};

/** A solid with its four visible faces. The back never faces the camera, so it is left out. */
function Box({ x, y, z = 0, w, d, h, front, side, top, children, className = '', delay = 0 }: BoxProps) {
  return (
    <div
      className={s.bx}
      style={{ left: x, top: y, width: w, height: d, transform: z ? `translateZ(${z}px)` : undefined }}
    >
      <div className={`${s.bx} ${className}`} style={{ width: w, height: d, animationDelay: `${delay}s` }}>
        <i className={s.right} style={{ left: w - h, width: h, height: d, background: side }} />
        <i className={s.leftf} style={{ width: h, height: d, background: side }} />
        <i className={s.frontf} style={{ width: w, height: h, background: front }}>
          {children}
        </i>
        <i
          className={s.topf}
          style={{ width: w, height: d, background: top, transform: `translateZ(${h}px)` }}
        />
      </div>
    </div>
  );
}

const LAV = { front: '#7A6ECB', side: '#6A5FB5', top: '#9A8EEF' };
const SKY = { front: '#3F8FCE', side: '#3B80B8', top: '#7CC2F5' };
const SHELF = { side: '#BDB8AC', top: '#F2F0EA' };

// 25 slots: 10 Regal Heritage, 10 with Balcony, 5 terrace rooms still in build.
const slots: { x: number; z: number; w: number; kind: 'RH' | 'BAL' | 'ghost' }[] = [];
for (let i = 0; i < 9; i++) slots.push({ x: 66 + i * 28.6, z: 13, w: 25, kind: 'RH' });
for (let i = 0; i < 8; i++) slots.push({ x: 66 + i * 32.3, z: 51, w: 28, kind: i ? 'BAL' : 'RH' });
for (let i = 0; i < 8; i++) slots.push({ x: 66 + i * 32.3, z: 91, w: 28, kind: i < 3 ? 'BAL' : 'ghost' });

const EXP_C = [
  ['#A9661E', '#93581A', '#DE9440'],
  ['#9A7318', '#866414', '#FFCE52'],
  ['#7A6ECB', '#6A5FB5', '#9A8EEF'],
  ['#3580BD', '#2F72A8', '#64BDFF'],
  ['#2F8260', '#2A7355', '#46B688'],
  ['#BE5176', '#A84668', '#F1769F'],
];
const CUPS = [
  ['#6B3F2A', '#77462F'],
  ['#8F6A3E', '#DDAE7A'],
  ['#4A2C1E', '#523121'],
  ['#966F42', '#F1C99A'],
  ['#4B7899', '#A0CEF1'],
  ['#8F713A', '#FFF3BC'],
  ['#4D6C8B', '#698EB3'],
  ['#7D705A', '#FFF7E1'],
];

type PersonProps = { color: string; cart?: boolean; path: string; dur: number; delay: number };
function Person({ color, cart, path, dur, delay }: PersonProps) {
  return (
    <div
      className={s.walker}
      style={{ offsetPath: `path('${path}')`, animationDuration: `${dur}s`, animationDelay: `${delay}s` }}
    >
      <div className={s.pv} style={{ left: -6, top: -6 }}>
        <Box x={0} y={0} w={12} d={12} h={18} front={color} side={color} top={color} />
        <Box x={2} y={2} z={18} w={8} d={8} h={8} front="#E8B88C" side="#D9A77A" top="#F2C9A0" />
        {cart && (
          <Box
            x={16}
            y={0}
            z={3}
            w={18}
            d={12}
            h={12}
            side="#8A7FD6"
            front="repeating-linear-gradient(90deg,#8A7FD6 0 2px,transparent 2px 5px)"
            top="repeating-linear-gradient(90deg,#B9B0F2 0 3px,transparent 3px 6px)"
          />
        )}
      </div>
    </div>
  );
}

/** Fixed geometry: rendered once, untouched by camera or tab changes. */
const Building = memo(function Building() {
  return (
    <>
      <div className={s.floor} />
      <div
        className={s.lane}
        style={{ left: 40, top: 118, width: 330, height: 52, background: 'rgba(138,127,214,.1)' }}
      />
      <div
        className={s.lane}
        style={{ left: 40, top: 246, width: 470, height: 44, background: 'rgba(90,169,230,.1)' }}
      />
      <b className={s.paint} style={{ left: 14, top: 74 }}>
        A1
      </b>
      <b className={s.paint} style={{ left: 14, top: 204 }}>
        A2
      </b>
      <Box
        x={0}
        y={-14}
        w={720}
        d={14}
        h={92}
        front="linear-gradient(180deg,#5B4FB8,#8A7FD6 60%,#B9B0F2)"
        side="#5B4FB8"
        top="#D6CFF0"
      >
        <span className={s.sign}>
          {store.sign[0]} <em>✦</em> {store.sign[1]}
        </span>
      </Box>
      <Box
        x={720}
        y={-14}
        w={14}
        d={488}
        h={92}
        front="#CFC7EE"
        side="repeating-linear-gradient(180deg,#E9E4FA 0 34px,#A9D0EE 34px 64px,#E9E4FA 64px 80px)"
        top="#D6CFF0"
      />
      <Box
        x={520}
        y={300}
        w={180}
        d={44}
        h={38}
        front="linear-gradient(90deg,#3A3A40,#121212)"
        side="#1E1E24"
        top="#2A2A30"
      >
        <span className={s.sku} style={{ color: '#F2D45C' }}>
          CHECKOUT · REVIEWS
        </span>
      </Box>
      <div
        className={s.bx}
        style={{ left: 530, top: 306, width: 110, height: 18, transform: 'translateZ(38.5px)' }}
      >
        <div className={s.belt} />
        {[0, 1.3, 2.6].map((d) => (
          <span key={d} className={s.star} style={{ animationDelay: `${d}s` }}>
            ★
          </span>
        ))}
      </div>
      <Box
        x={652}
        y={304}
        z={38}
        w={40}
        d={6}
        h={40}
        front="linear-gradient(180deg,#1E1E24,#2E2580)"
        side="#121212"
        top="#121212"
      >
        <span className={s.sku} style={{ color: '#F2D45C', fontSize: 12 }}>
          4.9★
        </span>
      </Box>
      <div className={s.dock}>IN ›› TRADE PARTNERS</div>
      <div className={s.coach}>
        <Box
          x={0}
          y={0}
          w={124}
          d={46}
          h={42}
          front="linear-gradient(90deg,#FFF 0 66%,#8A7FD6 66% 82%,#F2A33A 82%)"
          side="#F4F1EA"
          top="#FFF"
        />
      </div>
      {['#5AA9E6', '#6FCF97', '#F28DB2'].map((c, i) => (
        <Box
          key={c}
          x={232 + i * 58}
          y={412}
          w={48}
          d={30}
          h={26}
          front={`linear-gradient(90deg,#FFF 0 60%,${c} 60%)`}
          side="#ECE7DD"
          top="#FFF"
        />
      ))}
      <Person
        color="#F28DB2"
        cart
        dur={15}
        delay={0}
        path="M 110 400 L 350 260 L 350 145 L 80 145 L 350 145 L 350 260 Z"
      />
      <Person color="#5AA9E6" cart dur={12} delay={-4} path="M 80 268 L 470 268 L 560 290 L 470 268 Z" />
      <Person color="#6FCF97" dur={10} delay={-2} path="M 200 395 L 420 240 L 430 214 L 420 240 Z" />
      <Person color="#F2A33A" cart dur={16} delay={-7} path="M 500 140 L 700 140 L 700 240 L 500 240 Z" />
      <Person color="#8A7FD6" dur={18} delay={-9} path="M 360 300 L 360 120 L 480 120 L 480 300 Z" />
    </>
  );
});

const Gondola = ({ y, h }: { y: number; h: number }) => (
  <>
    <Box x={60} y={y} w={270} d={30} h={8} front="#2A2A30" side="#232328" top="#3A3A40" />
    <Box
      x={60}
      y={y}
      w={270}
      d={6}
      h={h}
      front="linear-gradient(180deg,#F7F5FF,#E9E4FA)"
      side="#DDD6F3"
      top="#FFF"
    />
  </>
);

const Rooms = memo(function Rooms({ drop }: { drop: string }) {
  return (
    <>
      <Gondola y={60} h={124} />
      {[8, 48, 88].map((z) => (
        <Box
          key={z}
          x={60}
          y={66}
          z={z}
          w={270}
          d={24}
          h={z === 8 ? 5 : 3}
          {...SHELF}
          front="linear-gradient(90deg,#5B4FB8,#2468AB)"
        >
          {z === 8 && <span className={s.strip}>{store.strip1}</span>}
        </Box>
      ))}
      {slots.map((b, i) =>
        b.kind === 'ghost' ? (
          <div
            key={i}
            className={s.bx}
            style={{ left: b.x, top: 68, width: 28, height: 18, transform: `translateZ(${b.z}px)` }}
          >
            <i className={`${s.frontf} ${s.ghost}`} style={{ width: 28, height: 28 }} />
            <i
              className={`${s.topf} ${s.ghost}`}
              style={{ width: 28, height: 18, transform: 'translateZ(28px)' }}
            />
          </div>
        ) : (
          <Box
            key={i}
            x={b.x}
            y={68}
            z={b.z}
            w={b.w}
            d={18}
            h={28}
            className={drop}
            delay={i * 0.03}
            {...(b.kind === 'RH' ? LAV : SKY)}
          >
            <span className={s.sku}>{b.kind}</span>
          </Box>
        ),
      )}
    </>
  );
});

const Experiences = memo(function Experiences({ drop }: { drop: string }) {
  return (
    <>
      <Gondola y={190} h={104} />
      {[8, 54].map((z) => (
        <Box
          key={z}
          x={60}
          y={196}
          z={z}
          w={270}
          d={24}
          h={z === 8 ? 5 : 3}
          {...SHELF}
          front="linear-gradient(90deg,#1E7A48,#7E5A12)"
        >
          {z === 8 && <span className={s.strip}>{store.strip2}</span>}
        </Box>
      ))}
      {store.experiences.map((t, i) => (
        <Box
          key={t}
          x={70 + (i % 3) * 86}
          y={198}
          z={i < 3 ? 13 : 57}
          w={78}
          d={18}
          h={38}
          className={drop}
          delay={i * 0.08}
          front={EXP_C[i][0]}
          side={EXP_C[i][1]}
          top={EXP_C[i][2]}
        >
          <span className={s.sku} style={{ fontSize: 10 }}>
            {t}
          </span>
        </Box>
      ))}
    </>
  );
});

const Coffee = memo(function Coffee({ drop }: { drop: string }) {
  return (
    <>
      <Box
        x={380}
        y={112}
        w={92}
        d={92}
        h={30}
        front="#A85A0E"
        side="#9A5210"
        top="linear-gradient(135deg,#F2A33A,#E8892A)"
      >
        <span className={s.sku} style={{ fontSize: 10 }}>
          NEW LAUNCH
        </span>
      </Box>
      {store.coffees.map((t, i) => (
        <Box
          key={t}
          x={386 + (i % 3) * 29}
          y={118 + Math.floor(i / 3) * 29}
          z={30}
          w={22}
          d={20}
          h={24}
          className={drop}
          delay={i * 0.06}
          front={CUPS[i][0]}
          side={CUPS[i][0]}
          top={CUPS[i][1]}
        >
          <span className={s.sku}>{t}</span>
        </Box>
      ))}
    </>
  );
});

const Stock = memo(function Stock({ drop }: { drop: string }) {
  return (
    <>
      {[520, 610, 700].map((x) => (
        <Box key={x} x={x} y={40} w={6} d={44} h={140} front="#4A4A52" side="#2A2A30" top="#3A3A40" />
      ))}
      {[20, 66, 112].map((z, r) => (
        <div key={z} className={s.pv}>
          <Box x={520} y={40} z={z} w={186} d={44} h={4} front="#E8892A" side="#C8701E" top="#F2A33A" />
          {[528, 572, 616, 660].map((x, i) => (
            <Box
              key={x}
              x={x}
              y={46}
              z={z + 4}
              w={36}
              d={32}
              h={24}
              className={drop}
              delay={r * 0.15 + i * 0.05}
              front="#C9A26B"
              side="#B49160"
              top="#E1B577"
            />
          ))}
        </div>
      ))}
    </>
  );
});

/** Camera presets: tilt, scale, yaw. */
const CAM: Record<View, [number, number, number]> = {
  store: [56, 0.68, -38],
  aisle: [52, 1.12, -32],
  planogram: [74, 1.75, 0],
  heat: [24, 0.7, -24],
};

type Props = {
  active: ZoneId | 'all';
  view: View;
  zoom: number;
  spin: number;
  tick: number;
  onPick: (z: ZoneId) => void;
};

export default function Store({ active, view, zoom, spin, tick, onPick }: Props) {
  // With no single zone active, the planogram reads the core range.
  const focus: ZoneId | 'all' = active === 'all' && view === 'planogram' ? 'rooms' : active;
  const [preset, base, yaw] = CAM[view];
  // The coffee table is read from above, so all eight cups show.
  const tilt = view === 'planogram' && focus === 'cafe' ? 46 : preset;
  const scale = +(base * zoom).toFixed(3);
  const rot = yaw + spin;
  const wide = view === 'store' || view === 'heat' || focus === 'all';
  const f = wide ? { x: 360, y: 230, h: 0 } : zones[focus];
  const face = `rotateZ(${-rot}deg) rotateX(${-tilt}deg)`;
  const world = `rotateX(${tilt}deg) rotateZ(${rot}deg) scale3d(${scale},${scale},${scale}) translate3d(${-f.x}px,${-f.y}px,${wide ? 0 : -f.h * 0.4}px)`;
  const flip = tick % 2 ? s.dropA : s.dropB;
  const drop = (z: ZoneId) => (tick && (active === 'all' || active === z) ? flip : '');
  // Fixtures standing between the camera and the active shelf step out of the way.
  const close = (view === 'planogram' || view === 'aisle') && focus !== 'all';
  const hide = (blocked: boolean) => (close && blocked ? ({ visibility: 'hidden' } as const) : undefined);

  return (
    <div className={s.world} data-testid="world" style={{ transform: world }}>
      <Building />
      <div className={s.heat} style={{ opacity: view === 'heat' ? 1 : 0 }} />
      <div className={s.pv}>
        <Rooms drop={drop('rooms')} />
      </div>
      <div className={s.pv} style={hide(focus === 'rooms')}>
        <Experiences drop={drop('exp')} />
      </div>
      <div className={s.pv} style={hide(focus === 'kitchen')}>
        <Coffee drop={drop('cafe')} />
      </div>
      <div className={s.pv}>
        <Stock drop={drop('kitchen')} />
      </div>
      {zoneIds.map((id) => {
        const z = zones[id];
        const on = active === id;
        const op = active === 'all' ? 0.3 : on ? 1 : 0;
        const [left, top, width, height] = z.foot;
        return (
          <div key={id} className={s.pv}>
            <div
              className={s.foot}
              style={{ left, top, width, height, opacity: op, '--ring': z.ring } as Vars}
            />
            <div className={s.lbl} style={{ left: z.x, top: z.y, transform: face }}>
              <span
                className={s.beam}
                style={{
                  opacity: view === 'planogram' ? 0 : op,
                  background: `linear-gradient(0deg, ${z.ring}cc, ${z.ring}00)`,
                }}
              />
            </div>
            <div
              className={s.lbl}
              style={{
                left: z.x,
                top: z.y,
                transform: `translateZ(${z.h}px) ${face} translateZ(150px) scale(${0.96 / scale})`,
                ...hide(!on && view === 'planogram'),
              }}
            >
              <button
                type="button"
                className={`${s.tag} ${on ? s.tagOn : ''}`}
                style={{ borderLeftColor: z.ring }}
                onClick={() => onPick(id)}
              >
                <span className={s.role} style={on ? undefined : { color: z.c }}>
                  {z.role}
                </span>
                <span className={s.name}>{z.name}</span>
                <span className={s.val}>
                  {z.val} <em>{z.delta}</em>
                </span>
                <span className="sr">: open the {z.lever} tab</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
