import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Play, Mail, Instagram, Linkedin, ChevronRight, X, Upload, Scissors, MessageSquare, Send } from 'lucide-react';
import { videos, showreel } from './data/videos';

// --- TEXTOS (PT-BR / EN) ---
const translations = {
  pt: {
    nav: { work: 'Trabalhos', process: 'Como funciona', contact: 'Contato' },
    hero: {
      eyebrow: 'Motion Designer & Editor de Vídeo',
      title1: 'Vídeos que fazem',
      title2: 'assistir até o fim.',
      desc: 'Edição e motion para Reels, Shorts, TikTok, VSLs e YouTube — com ritmo, legenda e acabamento de marca.',
      btnReel: 'Assistir showreel',
      btnWork: 'Ver trabalhos',
    },
    stats: { projects: 'projetos editados', years: 'anos de experiência', views: 'views geradas' },
    clients: 'Marcas e criadores que confiaram',
    work: { title: 'Trabalhos', subtitle: 'Clique em qualquer vídeo para assistir com som.', all: 'Todos', vertical: 'Vertical', horizontal: 'Horizontal' },
    process: {
      title: 'Como funciona',
      subtitle: 'Você grava, eu cuido do resto.',
      steps: [
        { t: 'Você envia', d: 'Brutos, roteiro e referências pelo Drive ou WeTransfer.' },
        { t: 'Eu edito', d: 'Cortes, legendas, motion, sound design e cor.' },
        { t: 'Revisão', d: 'Comentários direto no vídeo pelo Frame.io.' },
        { t: 'Entrega', d: 'Arquivo final pronto para postar, no formato certo.' },
      ],
      formatsTitle: 'Formatos',
      formats: ['Reels', 'Shorts', 'TikTok', 'Criativos para anúncio', 'VSL', 'YouTube'],
      includesTitle: 'Em todo vídeo',
      includes: ['Cortes estratégicos', 'Legendas dinâmicas', 'Motion graphics', 'Sound design', 'Correção de cor', 'Inserções de imagem e vídeo'],
      toolsTitle: 'Ferramentas',
    },
    contact: { title1: 'Tem um vídeo', title2: 'para editar?', desc: 'Mande uma mensagem com o que você precisa e eu respondo com prazo e orçamento.', btn: 'Pedir orçamento' },
    footer: 'Motion & Vídeo',
  },
  en: {
    nav: { work: 'Work', process: 'How it works', contact: 'Contact' },
    hero: {
      eyebrow: 'Motion Designer & Video Editor',
      title1: 'Videos people',
      title2: 'watch to the end.',
      desc: 'Editing and motion for Reels, Shorts, TikTok, VSLs and YouTube — with pacing, captions and on-brand finish.',
      btnReel: 'Watch showreel',
      btnWork: 'See work',
    },
    stats: { projects: 'projects edited', years: 'years of experience', views: 'views generated' },
    clients: 'Brands and creators I have worked with',
    work: { title: 'Work', subtitle: 'Click any video to watch it with sound.', all: 'All', vertical: 'Vertical', horizontal: 'Horizontal' },
    process: {
      title: 'How it works',
      subtitle: 'You record, I handle the rest.',
      steps: [
        { t: 'You send', d: 'Raw footage, script and references via Drive or WeTransfer.' },
        { t: 'I edit', d: 'Cuts, captions, motion, sound design and color.' },
        { t: 'Review', d: 'Comments right on the video through Frame.io.' },
        { t: 'Delivery', d: 'Final file ready to post, in the right format.' },
      ],
      formatsTitle: 'Formats',
      formats: ['Reels', 'Shorts', 'TikTok', 'Ad creatives', 'VSL', 'YouTube'],
      includesTitle: 'In every video',
      includes: ['Strategic cuts', 'Dynamic captions', 'Motion graphics', 'Sound design', 'Color correction', 'Image and video inserts'],
      toolsTitle: 'Tools',
    },
    contact: { title1: 'Got a video', title2: 'to edit?', desc: 'Send me a message with what you need and I will reply with timing and a quote.', btn: 'Request a quote' },
    footer: 'Motion & Video',
  },
};

const TOOLS = ['After Effects', 'Premiere Pro', 'Photoshop', 'Frame.io', 'Veo 3', 'Kling', 'Seedance', 'Nano Banana'];
const CONTACT = {
  email: 'higorpedrosaa@gmail.com',
  instagram: 'https://www.instagram.com/igoor.motion/',
  linkedin: 'https://www.linkedin.com/in/higorpedrosa1/',
};
const BLUE = '#1F6FFF';
const thumb = (id) => `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
const thumbFallback = (e, id) => { if (!e.target.dataset.fb) { e.target.dataset.fb = '1'; e.target.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`; } };

// --- AUXILIARES ---
const Reveal = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.12 });
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

const CountUp = ({ end, suffix = '' }) => {
  const ref = useRef(null);
  const [n, setN] = useState(end);
  useEffect(() => {
    const el = ref.current;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1600);
        setN(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      setN(0);
      requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, [end]);
  return <span ref={ref}>{n}{suffix}</span>;
};

// Player em tela cheia
const VideoModal = ({ video, onClose }) => {
  useEffect(() => {
    if (!video) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [video, onClose]);
  if (!video) return null;
  const vertical = video.format !== 'horizontal';
  return (
    <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <button onClick={onClose} aria-label="Fechar" className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-[#1F6FFF] text-white flex items-center justify-center transition-colors">
        <X size={20} />
      </button>
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative bg-black rounded-2xl overflow-hidden shadow-2xl ${vertical ? 'aspect-[9/16] h-[85svh] max-w-full' : 'aspect-video w-full max-w-5xl'}`}
      >
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={video.client}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      {video.client && (
        <div className="absolute bottom-4 left-0 right-0 text-center text-white/70 text-xs uppercase tracking-[0.3em] font-display pointer-events-none">{video.client}</div>
      )}
    </div>
  );
};

// Fundo do topo: colunas de vídeos rolando
const HeroMosaic = ({ items }) => {
  const cols = useMemo(() => {
    const c = [[], [], [], [], []];
    items.forEach((v, i) => c[i % 5].push(v));
    return c.map((col, i) => (col.length ? col : items.slice(i, i + 2)));
  }, [items]);
  return (
    <div className="absolute inset-0 flex gap-3 md:gap-5 justify-center opacity-35 pointer-events-none -rotate-6 scale-125" aria-hidden>
      {cols.map((col, ci) => (
        <div key={ci} className={`flex-shrink-0 w-28 sm:w-36 md:w-48 ${ci > 2 ? 'hidden md:block' : ''}`}>
          <div className={`flex flex-col gap-3 md:gap-5 ${ci % 2 ? 'animate-col-down' : 'animate-col-up'}`} style={{ animationDuration: `${50 + ci * 8}s` }}>
            {[...col, ...col, ...col, ...col].map((v, i) => (
              <div key={i} className="aspect-[9/16] rounded-2xl overflow-hidden bg-neutral-900">
                <img src={thumb(v.youtubeId)} onError={(e) => thumbFallback(e, v.youtubeId)} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const VideoCard = ({ video, lang, onPlay }) => {
  const vertical = video.format !== 'horizontal';
  const desc = video.desc?.[lang];
  return (
    <button
      onClick={() => onPlay(video)}
      className={`group relative w-full overflow-hidden rounded-2xl md:rounded-3xl bg-neutral-900 border border-neutral-800 hover:border-[#1F6FFF]/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(31,111,255,0.45)] text-left ${vertical ? 'aspect-[9/16]' : 'aspect-video col-span-2'}`}
    >
      <img src={thumb(video.youtubeId)} onError={(e) => thumbFallback(e, video.youtubeId)} alt={video.client} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all duration-300 group-hover:bg-[#1F6FFF] group-hover:border-[#1F6FFF] group-hover:scale-110">
          <Play fill="currentColor" size={18} className="ml-0.5" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5">
        <div className="text-white font-display font-black uppercase text-sm md:text-lg leading-tight">{video.client}</div>
        {desc && <div className="text-neutral-300 text-[11px] md:text-xs mt-1 font-body line-clamp-2">{desc}</div>}
      </div>
    </button>
  );
};

// --- PÁGINA ---
const App = () => {
  const [lang, setLang] = useState(() => (typeof navigator !== 'undefined' && !navigator.language?.startsWith('pt') ? 'en' : 'pt'));
  const [scrolled, setScrolled] = useState(false);
  const [playing, setPlaying] = useState(null);
  const [filter, setFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const featured = useMemo(() => {
    const f = videos.filter((v) => v.featured);
    return f.length ? f : videos;
  }, []);

  // Filtros: formatos (só se houver os dois) + clientes
  const clients = useMemo(() => {
    const count = {};
    videos.forEach((v) => { count[v.client] = (count[v.client] || 0) + 1; });
    return Object.entries(count).sort((a, b) => b[1] - a[1]).map(([name]) => name);
  }, []);
  const hasBothFormats = useMemo(() => new Set(videos.map((v) => v.format)).size > 1, []);
  const filters = [
    { key: 'all', label: t.work.all },
    ...(hasBothFormats ? [{ key: 'f:vertical', label: t.work.vertical }, { key: 'f:horizontal', label: t.work.horizontal }] : []),
    ...clients.map((c) => ({ key: `c:${c}`, label: c })),
  ];
  const filtered = videos.filter((v) => {
    if (filter === 'all') return true;
    if (filter.startsWith('f:')) return v.format === filter.slice(2);
    return v.client === filter.slice(2);
  });
  const LIMIT = 10;
  const visible = showAll || filter !== 'all' ? filtered : filtered.slice(0, LIMIT);

  const openReel = () => setPlaying(showreel || featured[0]);
  const stepIcons = [Upload, Scissors, MessageSquare, Send];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-body selection:bg-[#1F6FFF] selection:text-white overflow-x-hidden">
      {/* NAV */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 px-4 md:px-8 py-4 flex justify-between items-center ${scrolled ? 'bg-neutral-950/85 backdrop-blur-md border-b border-neutral-900' : ''}`}>
        <a href="#home" className="flex items-center gap-2 text-white">
          <span className="w-8 h-8 bg-[#1F6FFF] rounded flex items-center justify-center text-sm font-black">IP</span>
          <span className="hidden sm:block uppercase tracking-widest text-sm font-bold font-display">Igor Pedrosa</span>
        </a>
        <div className="flex items-center gap-5 md:gap-8">
          <div className="hidden md:flex gap-6 text-[11px] font-bold uppercase tracking-widest text-neutral-400">
            <a href="#work" className="hover:text-white transition-colors">{t.nav.work}</a>
            <a href="#process" className="hover:text-white transition-colors">{t.nav.process}</a>
            <a href="#contact" className="hover:text-white transition-colors">{t.nav.contact}</a>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest">
            {['pt', 'en'].map((l, i) => (
              <React.Fragment key={l}>
                {i > 0 && <span className="text-neutral-700">|</span>}
                <button onClick={() => setLang(l)} className={lang === l ? 'text-[#1F6FFF]' : 'text-neutral-500 hover:text-white'}>{l.toUpperCase()}</button>
              </React.Fragment>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="relative min-h-[100svh] flex items-center justify-center overflow-hidden px-4">
        <HeroMosaic items={featured} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,10,0.55)_0%,rgba(10,10,10,0.92)_60%,#0a0a0a_100%)]" />
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-neutral-950 to-transparent" />

        <div className="relative z-10 text-center max-w-4xl">
          <Reveal delay={100}>
            <p className="text-[#1F6FFF] font-mono mb-5 tracking-[0.3em] uppercase text-[10px] md:text-xs font-bold">{t.hero.eyebrow}</p>
          </Reveal>
          <Reveal delay={250}>
            <h1 className="font-display font-black uppercase text-white tracking-tight leading-[1.05] text-4xl sm:text-6xl md:text-7xl lg:text-8xl mb-6">
              {t.hero.title1}<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#1F6FFF]">{t.hero.title2}</span>
            </h1>
          </Reveal>
          <Reveal delay={400}>
            <p className="max-w-xl mx-auto text-neutral-300 text-sm md:text-lg font-light leading-relaxed mb-9">{t.hero.desc}</p>
          </Reveal>
          <Reveal delay={550}>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={openReel} className="group bg-[#1F6FFF] text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-3 hover:bg-white hover:text-black transition-all shadow-[0_0_40px_rgba(31,111,255,0.35)]">
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center"><Play fill="currentColor" size={11} className="ml-0.5" /></span>
                {t.hero.btnReel}
              </button>
              <a href="#work" className="group border border-neutral-700 bg-neutral-950/40 backdrop-blur px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs text-white flex items-center justify-center gap-2 hover:border-neutral-400 transition-all">
                {t.hero.btnWork} <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* NÚMEROS + CLIENTES */}
      <section className="relative z-10 border-y border-neutral-900 py-10 md:py-14">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-3 gap-4 text-center max-w-3xl mx-auto">
            {[[1000, '+', t.stats.projects], [7, '+', t.stats.years], [15, 'M+', t.stats.views]].map(([n, s, label]) => (
              <div key={label}>
                <div className="font-display font-black text-white text-3xl md:text-5xl"><CountUp end={n} suffix={s} /></div>
                <div className="text-neutral-500 text-[10px] md:text-xs uppercase tracking-widest font-bold mt-1">{label}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-neutral-600 text-[10px] uppercase tracking-[0.3em] font-bold mt-10 mb-5">{t.clients}</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 md:gap-x-12">
            {clients.map((c) => (
              <span key={c} className="font-display font-black uppercase text-neutral-400 text-base md:text-xl tracking-tight">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* TRABALHOS */}
      <section id="work" className="relative z-10 py-16 md:py-28 scroll-mt-16">
        <div className="container mx-auto px-4 md:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display font-black uppercase text-white text-3xl md:text-5xl tracking-tight">{t.work.title}</h2>
                <p className="text-neutral-500 text-sm md:text-base mt-2">{t.work.subtitle}</p>
              </div>
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap mb-8">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider border transition-colors ${filter === f.key ? 'bg-[#1F6FFF] border-[#1F6FFF] text-white' : 'border-neutral-800 text-neutral-400 hover:border-neutral-600 hover:text-white'}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-5">
            {visible.map((v) => (
              <VideoCard key={v.youtubeId} video={v} lang={lang} onPlay={setPlaying} />
            ))}
          </div>

          {filter === 'all' && !showAll && filtered.length > LIMIT && (
            <div className="text-center mt-10">
              <button onClick={() => setShowAll(true)} className="border border-neutral-700 hover:border-neutral-400 text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors">
                {lang === 'pt' ? `Ver todos (${filtered.length})` : `See all (${filtered.length})`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section id="process" className="relative z-10 py-16 md:py-28 bg-neutral-900/30 border-y border-neutral-900 scroll-mt-16">
        <div className="container mx-auto px-4 md:px-8">
          <Reveal>
            <h2 className="font-display font-black uppercase text-white text-3xl md:text-5xl tracking-tight">{t.process.title}</h2>
            <p className="text-neutral-500 text-sm md:text-base mt-2 mb-10 md:mb-14">{t.process.subtitle}</p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16">
            {t.process.steps.map((s, i) => {
              const Icon = stepIcons[i];
              return (
                <Reveal key={i} delay={i * 100}>
                  <div className="h-full bg-neutral-950 border border-neutral-800 rounded-3xl p-6 md:p-8">
                    <div className="flex items-center justify-between mb-6">
                      <span className="w-11 h-11 rounded-xl bg-[#1F6FFF]/10 text-[#1F6FFF] flex items-center justify-center"><Icon size={20} /></span>
                      <span className="font-mono text-neutral-700 text-sm font-bold">0{i + 1}</span>
                    </div>
                    <h3 className="font-display font-black uppercase text-white text-lg mb-2">{s.t}</h3>
                    <p className="text-neutral-400 text-sm leading-relaxed">{s.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {[
                [t.process.formatsTitle, t.process.formats, true],
                [t.process.includesTitle, t.process.includes, false],
                [t.process.toolsTitle, TOOLS, false],
              ].map(([title, list, accent]) => (
                <div key={title}>
                  <h4 className="text-neutral-500 text-[10px] uppercase tracking-[0.3em] font-bold mb-4">{title}</h4>
                  <div className="flex flex-wrap gap-2">
                    {list.map((x) => (
                      <span key={x} className={`px-3 py-1.5 rounded-full text-xs border ${accent ? 'border-[#1F6FFF]/40 text-white bg-[#1F6FFF]/10' : 'border-neutral-800 text-neutral-300'}`}>{x}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contact" className="relative z-10 py-16 md:py-28 scroll-mt-16">
        <div className="container mx-auto px-4 md:px-8">
          <Reveal>
            <div className="max-w-4xl mx-auto relative overflow-hidden rounded-[2rem] md:rounded-[3rem] border border-neutral-800 bg-neutral-900 p-8 md:p-16">
              <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#1F6FFF]/15 rounded-full blur-3xl" />
              <div className="relative">
                <h2 className="font-display font-black uppercase text-white text-3xl md:text-6xl tracking-tight leading-[1.05] mb-5">
                  {t.contact.title1}<br /><span className="text-[#1F6FFF]">{t.contact.title2}</span>
                </h2>
                <p className="text-neutral-400 text-sm md:text-lg max-w-lg mb-8 md:mb-10">{t.contact.desc}</p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center justify-center gap-3 bg-[#1F6FFF] text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs hover:bg-white hover:text-black transition-all">
                    <Mail size={16} /> {t.contact.btn}
                  </a>
                  <div className="flex gap-3 justify-center">
                    <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-12 h-12 rounded-full bg-neutral-800 hover:bg-[#1F6FFF] text-white flex items-center justify-center transition-colors"><Instagram size={18} /></a>
                    <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-12 h-12 rounded-full bg-neutral-800 hover:bg-[#1F6FFF] text-white flex items-center justify-center transition-colors"><Linkedin size={18} /></a>
                  </div>
                </div>
                <p className="text-neutral-500 text-xs md:text-sm mt-6 break-all">{CONTACT.email}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="relative z-10 py-8 border-t border-neutral-900 text-[10px] uppercase tracking-[0.3em] font-bold font-display">
        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-500">
          <div className="text-white">IGOR <span className="text-[#1F6FFF]">PEDROSA</span></div>
          <div>© {new Date().getFullYear()} — {t.footer}</div>
          <div className="flex gap-6">
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </footer>

      <VideoModal video={playing} onClose={() => setPlaying(null)} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@700;900&family=Inter:wght@300;400;500;700&display=swap');
        .font-display { font-family: 'DM Sans', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        html { scroll-behavior: smooth; background: #0a0a0a; }
        @keyframes colUp { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        @keyframes colDown { from { transform: translateY(-50%); } to { transform: translateY(0); } }
        .animate-col-up { animation: colUp linear infinite; }
        .animate-col-down { animation: colDown linear infinite; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fadeIn .25s ease-out; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { scrollbar-width: none; }
        @media (prefers-reduced-motion: reduce) {
          .animate-col-up, .animate-col-down { animation: none; }
        }
      `}</style>
    </div>
  );
};

export default App;
