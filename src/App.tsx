import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

const assets = `${import.meta.env.BASE_URL}assets`;
const roasts = [
  { name: 'LIGHT', ja: '浅煎り', notes: 'MANDARIN / WHITE FLOWER', copy: 'みかんと白い花の香り。朝の一杯に。', price: 1600, bg: '#ef9a2e', fg: '#24180f', word: '#fff3df', cup: 'f8da9c06979484eb.png', circle: '175a2ad594aae4ab.svg', ids: ['21:72', '21:110', '21:70', '21:114'] },
  { name: 'MEDIUM', ja: '中煎り', notes: 'ROASTED NUT / CARAMEL', copy: '焼いた木の実の甘さ。毎日飲む人に。', price: 1500, bg: '#b92c1c', fg: '#fff3df', word: '#ffc24a', cup: '2f07b2b465d501da.png', circle: '05264bb1d5854a51.svg', ids: ['21:73', '21:111', '21:68', '21:118'] },
  { name: 'DARK', ja: '深煎り', notes: 'CACAO / BROWN SUGAR', copy: 'カカオのような苦み。ミルクにも合います。', price: 1550, bg: '#17453b', fg: '#fff3df', word: '#f2a443', cup: '9462f315c496f08b.png', circle: '9faa0ea49748ef19.svg', ids: ['21:74', '21:112', '21:69', '21:122'] },
] as const;
const heroCups = ['3f0c34b04c3323af.png', roasts[1].cup, roasts[2].cup] as const;
const beans = [
  ['e7109855340aa084.svg', 75.7, 80.6, 0, 4],
  ['05ea98c0ed4a179a.svg', 47.0, 84.2, -47, 3.5],
  ['045a5477e2eb851d.svg', 35.0, 87.2, -94, 4],
  ['7e084c437259aa88.svg', 17.7, 38.3, -141, 4.3],
  ['8ff524337a498f2f.svg', 63.0, 22.1, -172, 4.8],
  ['ac06b1278b09eb45.svg', 90.3, 35.3, -125, 3.9],
  ['fa4a87d7662a1e6e.svg', 96.3, 46.0, -78, 4.8],
  ['5dc0f21a2dca45dd.svg', 5.7, 51.6, -31, 3.2],
] as const;
const nav = [{ id: 'coffee', label: 'COFFEE' }, { id: 'story', label: 'OUR STORY' }, { id: 'club', label: 'COFFEE CLUB' }, { id: 'visit', label: 'VISIT' }];
const yen = (amount: number) => `¥${amount.toLocaleString('ja-JP')}`;
const code = (n: number) => `0${n + 1}`;
const frame = 'mx-auto w-full max-w-[1600px] px-5 sm:px-9 lg:px-14';
const caption = 'font-mono text-sm font-medium uppercase tracking-[.12em]';
const display = 'font-display uppercase leading-[.99]';
const action = 'inline-flex min-h-12 items-center justify-center gap-5 rounded-full px-5 text-sm font-bold tracking-[.055em] transition-colors';
const heroWordSize = (index: number) => index === 1 ? 'min(23cqw, 17.5rem)' : 'min(32cqw, 22.5rem)';
const heroCupStyle = 'size-full rounded-full object-contain [filter:drop-shadow(4px_9px_0_#24180f30)_drop-shadow(6px_14px_20px_#24180f24)]';

function Icon({ kind, size = 19 }: { kind: 'right' | 'up' | 'down' | 'left' | 'bag' | 'spark' | 'close' | 'pause' | 'play'; size?: number }) {
  const paths = { right: 'M3 12h17m-6-6 6 6-6 6', left: 'M21 12H4m6-6-6 6 6 6', up: 'M5 19 19 5M8 5h11v11', down: 'M12 3v17m-6-6 6 6 6-6', bag: 'M4 8h16l1 13H3L4 8Zm4 2V7a4 4 0 0 1 8 0v3', spark: 'M12 1v22M1 12h22M4.2 4.2l15.6 15.6m0-15.6L4.2 19.8', close: 'm5 5 14 14M19 5 5 19', pause: 'M9 5v14m6-14v14', play: 'm8 5 11 7-11 7V5Z' };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[kind]} /></svg>;
}

function Photo({ file, alt, className = '', eager = false }: { file: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed ? <span role="img" aria-label={alt || undefined} aria-hidden={!alt} className={`${className} grid place-items-center bg-ink font-mono text-sm text-paper`}>AKARI COFFEE</span> : <img src={`${assets}/${file}`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager && alt ? 'high' : undefined} decoding="async" className={className} onError={() => setFailed(true)} />;
}

function Signature() {
  return <a href="#top" aria-label="AKARI COFFEE トップ" className="inline-flex min-h-11 items-center gap-2.5">
    <Icon kind="spark" size={25} />
    <span className="font-display text-[25px] leading-none tracking-[.01em] sm:text-[27px]">AKARI COFFEE<span className="ml-0.5">.</span></span>
  </a>;
}

function RoastHero({ index, orbit, change, playing, setPlaying, add, openBag, count }: { index: number; orbit: { turn: number; delta: number; angle: number }; change: (index: number) => void; playing: boolean; setPlaying: (playing: boolean) => void; add: (index: number) => void; openBag: () => void; count: number }) {
  const roast = roasts[index];
  const previousIndex = ((index - (orbit.delta ?? 0)) % 3 + 3) % 3;
  const previous = roasts[previousIndex];
  const moving = orbit.turn > 0;
  const returning = moving && index === 0;
  const previousCup = heroCups[previousIndex];
  const direction = 'cubic-bezier(.76,0,.18,1)';
  const arrival = 'cubic-bezier(.16,1,.3,1)';
  const [mobileNav, setMobileNav] = useState(false);
  const iconButton = 'inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-current/40 transition-colors hover:bg-black/10';

  return <section id="top" data-node-id="21:67" aria-label="焙煎セレクター" className="relative isolate overflow-hidden" style={{ backgroundColor: moving ? previous.bg : roast.bg, color: roast.fg }}>
    {moving && <div key={`circle-${orbit.turn}`} data-node-id={roast.ids[2]} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-20 size-[max(160vw,1900px)] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ animation: `roast-circle 950ms ${direction} both`, backgroundColor: roast.bg }}>
      <img src={`${assets}/${roast.circle}`} alt="" className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 scale-[2]" />
    </div>}
    <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_49%_38%,#fff3df38,transparent_62%)]" />
    <header className={`${frame} relative z-20 flex h-[74px] items-center justify-between gap-3`}>
      <Signature />
      <nav aria-label="メインナビゲーション" className="hidden items-center gap-7 md:flex lg:gap-10">{nav.map(({ id, label }) => <a key={id} href={`#${id}`} className={`${caption} inline-flex min-h-11 items-center hover:underline hover:underline-offset-4`}>{label}</a>)}</nav>
      <div className="flex items-center gap-2">
        <button type="button" aria-expanded={mobileNav} aria-controls="mobile-nav" onClick={() => setMobileNav(!mobileNav)} className="min-h-11 px-2 font-mono text-sm md:hidden">{mobileNav ? 'CLOSE' : 'MENU'}</button>
        <button type="button" onClick={openBag} aria-label={`バッグ、${count}点`} className="flex min-h-11 items-center gap-2 rounded-full border border-current/45 px-3.5 font-mono text-sm hover:bg-black/10"><Icon kind="bag" size={17} /><span>{count}</span></button>
      </div>
      <nav id="mobile-nav" aria-label="モバイルナビゲーション" hidden={!mobileNav} className="absolute inset-x-5 top-[68px] z-30 border border-ink bg-paper p-3 text-ink shadow-lg md:hidden">{nav.map(({ id, label }) => <a key={id} href={`#${id}`} onClick={() => setMobileNav(false)} className={`${caption} flex min-h-11 items-center justify-between px-3 hover:bg-honey`}>{label}<Icon kind="up" size={15} /></a>)}</nav>
    </header>

    <div className={frame}>
      <div className="relative flex h-[clamp(274px,79vw,380px)] flex-col items-center border-t border-current/35 [container-type:inline-size] sm:h-[clamp(370px,40vw,540px)]">
        <div className={`${caption} absolute top-4 z-10 flex items-center gap-2 text-center sm:top-5`}><span className="size-1.5 rounded-full bg-current" /> THE ROAST SERIES <span aria-hidden="true">/</span> {code(index)}</div>
        <span aria-hidden="true" className="absolute left-0 top-[49%] hidden font-mono text-lg sm:block">+</span>
        <span aria-hidden="true" className="absolute right-0 top-[49%] hidden font-mono text-lg sm:block">+</span>
        <h1 className="sr-only">AKARI COFFEE — The Roast Series</h1>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[16%] bottom-[42%] grid place-items-center overflow-hidden sm:top-[9%] sm:bottom-[15%]">
          {moving && <span key={`old-text-${orbit.turn}`} className={`${display} absolute leading-[1.06] tracking-[-.025em]`} style={{ fontSize: heroWordSize(previousIndex), color: previous.word, animation: `roast-word-out 600ms ${direction} both` }}>{previous.name}</span>}
          <span key={`text-${orbit.turn}`} data-node-id={roast.ids[0]} className={`${display} relative leading-[1.06] tracking-[-.025em]`} style={{ fontSize: heroWordSize(index), color: roast.word, animation: moving ? `roast-word-in 800ms ${arrival} both` : undefined }}>{roast.name}</span>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-12 bottom-0 overflow-hidden opacity-65 sm:top-8" data-node-id="21:75">
          <div className="absolute left-1/2 top-[51%] aspect-square w-[min(96%,1200px)] -translate-x-1/2 -translate-y-1/2">
            <div key={`orbit-${orbit.turn}`} className="absolute inset-0" style={{ '--orbit-from': `${orbit.angle + (moving ? 120 : 0)}deg`, '--orbit-to': `${orbit.angle}deg`, animation: moving ? `roast-beans 1200ms ${direction} both` : undefined } as CSSProperties}>
              {beans.map(([file, x, y, angle, scale]) => <img key={file} src={`${assets}/${file}`} alt="" className="absolute max-w-none [scale:.58] sm:[scale:.85]" style={{ left: `${x}%`, top: `${y}%`, transform: `translate(-50%, -50%) rotate(${angle}deg) scale(${scale / 5})` }} />)}
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute left-1/2 top-[59%] aspect-square w-[min(63cqw,250px)] -translate-x-1/2 -translate-y-1/2 sm:top-[52%] sm:w-[clamp(256px,33cqw,412px)]">
          {moving && <div key={`old-cup-${orbit.turn}`} aria-hidden="true" className="absolute inset-0" style={{ animation: `roast-cup-out 1080ms ${direction} both` }}><Photo key={previousCup} file={previousCup} alt="" className={heroCupStyle} eager /></div>}
          <div key={`cup-${orbit.turn}`} data-node-id={returning ? '21:113' : roast.ids[1]} className="absolute inset-0" style={{ animation: moving ? `roast-cup-in 900ms ${arrival} both` : undefined }}>
            <Photo file={heroCups[index]} alt={`${roast.ja}のコーヒーカップを真上から見た写真`} className={heroCupStyle} eager />
          </div>
        </div>
      </div>
      <div className="relative z-10 grid items-end gap-3 pb-6 sm:grid-cols-2 sm:gap-x-6 sm:pb-7 lg:grid-cols-[1fr_auto_1fr] lg:gap-7">
        <div aria-live={playing ? 'off' : 'polite'} className="sm:min-h-[103px]">
          <div key={`note-${orbit.turn}`} data-node-id={roast.ids[3]} style={{ animation: moving ? `roast-note 440ms ${arrival} 210ms both` : undefined }}>
            <p className={caption}>{code(index)} / {roast.name} ROAST</p>
            <p lang="ja" className="mt-1 font-['Zen_Kaku_Gothic_New:Black'] text-[32px] leading-tight font-black lg:text-[40px]">{roast.ja}</p>
            <p className="mt-1.5 text-sm leading-relaxed">{roast.copy}</p>
          </div>
        </div>
        <div role="group" className="flex flex-wrap items-center gap-x-0.5 gap-y-1 sm:col-span-2 sm:row-start-2 sm:justify-center lg:col-span-1 lg:row-start-auto lg:gap-1.5" aria-label="焙煎の切り替え">
          <button type="button" className={iconButton} onClick={() => change(index + 2)} aria-label="前の焙煎"><Icon kind="left" size={16} /></button>
          {roasts.map((item, id) => <button type="button" key={item.name} onClick={() => change(id)} aria-pressed={index === id} aria-label={`${item.name} / ${item.ja}`} className="grid size-11 place-items-center rounded-full font-mono text-sm hover:bg-black/10 aria-pressed:bg-paper aria-pressed:text-ink">{code(id)}</button>)}
          <button type="button" className={iconButton} onClick={() => change(index + 1)} aria-label="次の焙煎"><Icon kind="right" size={16} /></button>
          <button type="button" onClick={() => setPlaying(!playing)} aria-label="焙煎の自動再生" aria-pressed={playing} className="grid size-11 place-items-center rounded-full hover:bg-black/10"><Icon kind={playing ? 'pause' : 'play'} size={17} /></button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end lg:gap-5">
          <p className="font-mono text-sm font-medium">200g <span className="ml-1">{yen(roast.price)}</span></p>
          <button type="button" onClick={() => add(index)} className={`${action} bg-ink text-paper hover:bg-[#48301e]`}>ADD TO BAG <Icon kind="up" size={16} /></button>
        </div>
      </div>
    </div>
  </section>;
}

function SectionTitle({ label, children }: { label: string; children: ReactNode }) {
  return <div><p className={caption}>{label}</p><h2 className={`${display} mt-4 text-[clamp(3.25rem,7.7vw,7.1rem)] tracking-[-.02em]`}>{children}</h2></div>;
}

export default function App() {
  const [hero, setHero] = useState({ index: 0, turn: 0, delta: 0, angle: 0 });
  const [playing, setPlaying] = useState(false);
  const [bag, setBag] = useState([0, 0, 0]);
  const [showBag, setShowBag] = useState(false);
  const [club, setClub] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const bagButton = useRef<HTMLElement | null>(null);
  const count = bag.reduce((a, b) => a + b, 0);
  const total = bag.reduce((sum, qty, i) => sum + qty * roasts[i].price, 0);

  function change(index: number) {
    setPlaying(false);
    setHero((old) => {
      const next = index % roasts.length;
      return old.index === next ? old : { index: next, turn: old.turn + 1, delta: next - old.index, angle: old.angle - 120 };
    });
  }

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setHero((old) => {
        const index = (old.index + 1) % roasts.length;
        return { index, turn: old.turn + 1, delta: index - old.index, angle: old.angle - 120 };
      });
    }, 3000);
    return () => window.clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (showBag && !element.open) element.showModal();
    if (!showBag && element.open) element.close();
  }, [showBag]);

  function openBag() {
    bagButton.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setPlaying(false);
    setShowBag(true);
  }

  function quantity(i: number, delta: number) {
    setBag((old) => old.map((qty, id) => id === i ? Math.max(0, qty + delta) : qty));
  }

  function add(i: number) {
    quantity(i, 1);
    openBag();
  }

  return <>
    <RoastHero index={hero.index} orbit={hero} change={change} playing={playing} setPlaying={setPlaying} add={add} openBag={openBag} count={count} />
    <div className="border-y border-ink bg-ink text-paper">
      <div className={`${frame} ${caption} flex min-h-[53px] flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2`}>
        <span>SMALL BATCH COFFEE</span><Icon kind="spark" size={16} /><span className="hidden sm:inline">ROASTED IN TOKYO</span><span className="hidden sm:inline"><Icon kind="spark" size={16} /></span><a href="#coffee" className="inline-flex min-h-11 items-center gap-2 hover:underline">EXPLORE <Icon kind="down" size={15} /></a>
      </div>
    </div>

    <main>
      <section id="coffee" className={`${frame} scroll-mt-5 py-16 lg:py-24`}>
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5 lg:mb-12">
          <SectionTitle label="01 / THE COFFEE">FIND YOUR ROAST.</SectionTitle>
          <p className="max-w-72 text-sm font-bold leading-relaxed sm:text-base">華やかな浅煎りから、奥行きのある深煎りまで。今日の気分で、一杯を選ぶ。</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {roasts.map((roast, index) => <article key={roast.name} className="group min-w-0 border border-ink">
            <div className="relative grid aspect-[1.27] place-items-center overflow-hidden" style={{ background: roast.bg, color: roast.fg }}>
              <span className={`${caption} absolute top-3 left-4`}>{code(index)} / ROAST</span>
              <span aria-hidden="true" className={`${display} absolute top-1/2 -translate-y-1/2 text-[clamp(3.4rem,9vw,10rem)] tracking-tight`} style={{ color: roast.word }}>{roast.name}</span>
              <Photo file={roast.cup} alt={`${roast.ja}のカップ`} className="relative aspect-square w-[54%] rounded-full object-contain drop-shadow-[7px_12px_0_rgba(30,17,10,.25)] transition-transform duration-500 group-hover:rotate-6" />
            </div>
            <div className="p-4 lg:p-5">
              <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="text-xl font-bold">{roast.name} / {roast.ja}</h3><span className="font-mono text-sm">{yen(roast.price)}</span></div>
              <p className="mt-2 font-mono text-sm">{roast.notes}</p>
              <button type="button" onClick={() => add(index)} aria-label={`${roast.ja} 200gをバッグに追加`} className="mt-4 flex min-h-11 w-full items-center justify-between border-t border-ink/25 pt-2 text-sm font-bold hover:underline"><span>ADD TO BAG · 200g</span><Icon kind="right" /></button>
            </div>
          </article>)}
        </div>
      </section>

      <section id="story" className="grid scroll-mt-5 bg-ink text-paper md:grid-cols-2">
        <div className="order-2 min-h-64 md:order-1"><Photo file="slow-pour.png" alt="湯を注いでハンドドリップでコーヒーを淹れる様子" className="h-full min-h-64 w-full object-cover object-[65%_center]" /></div>
        <div className="order-1 px-5 py-14 sm:px-9 md:order-2 lg:px-14 lg:py-24">
          <SectionTitle label="02 / OUR STORY">GOOD THINGS<br />TAKE TIME.</SectionTitle>
          <p className="mt-6 max-w-[30rem] text-base leading-[1.95]">豆ごとの香りと甘さが、いちばん引き立つところまで。あかり珈琲では少しずつ焙煎し、淹れ方まで考えて味をつくります。</p>
          <a href="#coffee" className={`${action} mt-7 border border-paper hover:bg-paper hover:text-ink`}>MEET THE ROASTS <Icon kind="up" size={16} /></a>
        </div>
      </section>

      <section id="club" className="scroll-mt-5 border-b border-ink bg-[#e9dfca]">
        <div className={`${frame} grid gap-10 py-16 md:grid-cols-[1.15fr_1fr] lg:py-24`}>
          <SectionTitle label="03 / COFFEE CLUB">NEVER RUN<br />OUT.</SectionTitle>
          <div className="self-end">
            <p className="max-w-md text-base leading-relaxed">お気に入りの一杯を、毎月の習慣に。定期便の焙煎を選んで、内容をプレビューできます。</p>
            <div className="mt-5 flex flex-wrap gap-2" aria-label="定期便の焙煎">{roasts.map((r, i) => <button key={r.name} type="button" aria-pressed={club === i} onClick={() => setClub(i)} className={`${action} border border-ink hover:bg-ink hover:text-paper aria-pressed:bg-ink aria-pressed:text-paper`}>{r.name}</button>)}</div>
            <p aria-live="polite" className="mt-4 min-h-12 border-t border-ink/30 pt-3 text-sm font-bold">{club === null ? '焙煎を選択してください。' : `${roasts[club].ja} / 毎月200g · ${yen(roasts[club].price)}：プレビュー（お申し込みはできません）`}</p>
          </div>
        </div>
      </section>

      <section id="visit" className={`${frame} flex scroll-mt-5 flex-wrap items-end justify-between gap-8 py-16 lg:py-24`}>
        <SectionTitle label="04 / THE SHOP">COME SAY HI.</SectionTitle>
        <div className="max-w-sm">
          <p className="text-xl font-bold">AKARI COFFEE / あかり珈琲</p>
          <p className="mt-2 text-base leading-relaxed">店頭では、その日の豆をハンドドリップで。店舗の住所・営業時間は公開準備中です。</p>
          <a href="#top" className={`${action} mt-4 border border-ink hover:bg-ink hover:text-paper`}>BACK TO TOP <Icon kind="up" size={16} /></a>
        </div>
      </section>
    </main>
    <footer className="border-t border-ink bg-paper"><div className={`${frame} flex flex-wrap items-center justify-between gap-3 py-4`}><Signature /><p className="font-mono text-sm">© {new Date().getFullYear()} AKARI COFFEE</p></div></footer>

    <dialog ref={dialog} aria-labelledby="bag-title" onClose={() => { setShowBag(false); bagButton.current?.focus(); }} onClick={(event) => { if (event.target === event.currentTarget) setShowBag(false); }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto bg-paper p-0 text-ink shadow-2xl backdrop:bg-black/65">
      <div className="p-5 sm:p-7">
        <div className="flex items-center justify-between border-b border-ink pb-3"><h2 id="bag-title" className={`${display} text-4xl`}>YOUR BAG / {count}</h2><button type="button" autoFocus className="grid size-11 place-items-center rounded-full hover:bg-ink/10" aria-label="バッグを閉じる" onClick={() => setShowBag(false)}><Icon kind="close" /></button></div>
        {count === 0 ? <p className="py-7 text-base">バッグはまだ空です。</p> : <ul>{roasts.map((r, i) => bag[i] > 0 && <li key={r.name} className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/25 py-3"><div><p className="font-bold">{r.name} / {r.ja}</p><p className="mt-1 font-mono text-sm">{yen(r.price)} · 200g</p></div><div className="flex items-center"><button type="button" aria-label={`${r.ja}を減らす`} className="size-11 rounded-full hover:bg-ink/10" onClick={() => quantity(i, -1)}>−</button><span className="w-7 text-center font-mono">{bag[i]}</span><button type="button" aria-label={`${r.ja}を増やす`} className="size-11 rounded-full hover:bg-ink/10" onClick={() => quantity(i, 1)}>+</button></div></li>)}</ul>}
        <div className="mt-5 flex justify-between font-mono text-base" aria-live="polite"><span>SUBTOTAL</span><span>{yen(total)}</span></div>
        <p className="mt-3 text-sm leading-relaxed">プレビュー用のバッグです。注文・決済は行われません。</p>
        <button type="button" onClick={() => setShowBag(false)} className={`${action} mt-5 bg-ink text-paper hover:bg-[#48301e]`}>CONTINUE EXPLORING <Icon kind="right" size={16} /></button>
      </div>
    </dialog>
  </>;
}
