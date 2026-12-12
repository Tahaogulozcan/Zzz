import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Menu,
  Search,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ArticleModal } from './components/ArticleModal';
import { AudioBars } from './components/AudioBars';
import { CryptoLab } from './components/CryptoLab';
import { SceneMode, ShadowBackdrop } from './components/ShadowBackdrop';
import { DiscordIcon, InstagramIcon, SnapchatIcon } from './components/SocialIcons';
import {
  ArticleCategory,
  CYBER_ARTICLES,
  CYBER_GLOSSARY,
  HIDDEN_DOSSIERS,
  NETWORK_LAYERS,
  TIMELINE_MILESTONES,
} from './data/articles';
import { ambientAudio, AudioPreset } from './lib/ambientAudio';

interface SocialAccount {
  id: 'snapchat' | 'instagram' | 'discord';
  platform: string;
  handle: string;
  url?: string;
  note: string;
  actionLabel: string;
}

const SOCIAL_ACCOUNTS: SocialAccount[] = [
  {
    id: 'snapchat',
    platform: 'Snapchat',
    handle: '@misukiyan',
    url: 'https://www.snapchat.com/add/misukiyan',
    note: 'Günlük anlık paylaşımlar ve doğrudan hızlı iletişim.',
    actionLabel: 'Snapchat’te Ekle',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@xantivac',
    url: 'https://www.instagram.com/xantivac/',
    note: 'Görsel arşiv, karanlık estetik ve aktif resmi profil.',
    actionLabel: 'Instagram’a Git',
  },
  {
    id: 'discord',
    platform: 'Discord',
    handle: '@q1wyn',
    note: 'Gece sohbetleri, kapalı topluluklar ve doğrudan mesajlaşma.',
    actionLabel: 'Discord Adını Kopyala',
  },
];

const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Tümü',
  'Dark Web',
  'Siber Kültür',
  'Dijital İz',
  'Güvenlik',
];

const SIGNATURE_QUOTES = [
  {
    text: '2019’dan beri sanalın derinliklerindeyiz; sessiz kalır, büyük iz bırakırız.',
    tag: 'Gece Notu · 01',
  },
  {
    text: 'Yüzey ağı kalabalıktır; gerçek hikaye her zaman alt katmanlarda yazılır.',
    tag: 'Gece Notu · 02',
  },
  {
    text: 'Kopyalanan her şey aslının gölgesinde kalır.',
    tag: 'Gece Notu · 03',
  },
  {
    text: 'İtibar gürültüyle değil, yıllarca süren tutarlı icraatlerle kurulur.',
    tag: 'Gece Notu · 04',
  },
];

const AUDIO_PRESETS: { id: AudioPreset; label: string }[] = [
  { id: 'synth', label: 'Karanlık Synth' },
  { id: 'pulse', label: 'Derin Bas' },
  { id: 'rain', label: 'Gece Yağmuru' },
];

export default function App() {
  const [sceneMode, setSceneMode] = useState<SceneMode>('noir');
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioPreset, setAudioPreset] = useState<AudioPreset>('synth');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeDossierId, setActiveDossierId] = useState<string>(HIDDEN_DOSSIERS[0].id);
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory>('Tümü');
  const [openArticleId, setOpenArticleId] = useState<string | null>(null);
  const [activeLayerId, setActiveLayerId] = useState<string>(NETWORK_LAYERS[2].id);
  const [glossaryQuery, setGlossaryQuery] = useState('');

  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  const toggleAudio = useCallback(async () => {
    if (audioPlaying) {
      ambientAudio.stop();
      setAudioPlaying(false);
    } else {
      await ambientAudio.start(audioPreset);
      setAudioPlaying(true);
    }
  }, [audioPlaying, audioPreset]);

  const handlePresetChange = useCallback(
    async (preset: AudioPreset) => {
      setAudioPreset(preset);
      if (audioPlaying) {
        await ambientAudio.setPreset(preset);
      } else {
        await ambientAudio.start(preset);
        setAudioPlaying(true);
      }
    },
    [audioPlaying]
  );

  const handleCopyHandle = useCallback(async (id: string, handle: string) => {
    try {
      await navigator.clipboard.writeText(handle);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = handle;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    }
  }, []);

  const activeDossier = useMemo(
    () => HIDDEN_DOSSIERS.find((d) => d.id === activeDossierId) ?? HIDDEN_DOSSIERS[0],
    [activeDossierId]
  );

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'Tümü') return CYBER_ARTICLES;
    return CYBER_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const openArticleIndex = useMemo(
    () => CYBER_ARTICLES.findIndex((a) => a.id === openArticleId),
    [openArticleId]
  );
  const openArticle = openArticleIndex >= 0 ? CYBER_ARTICLES[openArticleIndex] : null;

  const handlePrevArticle = useCallback(() => {
    if (openArticleIndex < 0) return;
    const prevIdx = (openArticleIndex - 1 + CYBER_ARTICLES.length) % CYBER_ARTICLES.length;
    setOpenArticleId(CYBER_ARTICLES[prevIdx].id);
  }, [openArticleIndex]);

  const handleNextArticle = useCallback(() => {
    if (openArticleIndex < 0) return;
    const nextIdx = (openArticleIndex + 1) % CYBER_ARTICLES.length;
    setOpenArticleId(CYBER_ARTICLES[nextIdx].id);
  }, [openArticleIndex]);

  const activeLayer = useMemo(
    () => NETWORK_LAYERS.find((layer) => layer.id === activeLayerId) ?? NETWORK_LAYERS[0],
    [activeLayerId]
  );

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLocaleLowerCase('tr');
    if (!q) return CYBER_GLOSSARY;
    return CYBER_GLOSSARY.filter(
      (item) =>
        item.term.toLocaleLowerCase('tr').includes(q) ||
        item.category.toLocaleLowerCase('tr').includes(q) ||
        item.definition.toLocaleLowerCase('tr').includes(q)
    );
  }, [glossaryQuery]);

  const prevQuote = () => {
    setQuoteIndex((i) => (i - 1 + SIGNATURE_QUOTES.length) % SIGNATURE_QUOTES.length);
  };

  const nextQuote = () => {
    setQuoteIndex((i) => (i + 1) % SIGNATURE_QUOTES.length);
  };

  const activeQuote = SIGNATURE_QUOTES[quoteIndex];

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-40 border-b border-zinc-900 bg-[#050505]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#ana-sayfa"
            className="font-display text-lg font-bold tracking-tight text-white transition-colors hover:text-rose-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            Kahbe
          </a>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            aria-label="Ana menü"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
          >
            <a
              href="#biz-kimiz"
              className="py-1 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              Biz Kimiz
            </a>
            <a
              href="#arsiv"
              className="py-1 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              Arşiv
            </a>
            <a
              href="#katmanlar"
              className="py-1 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              Katmanlar
            </a>
            <a
              href="#kripto"
              className="py-1 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              Kripto
            </a>
            <a
              href="#iletisim"
              className="py-1 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              İletişim
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleAudio}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                audioPlaying
                  ? 'border-rose-600/60 bg-rose-600/15 text-rose-200 hover:bg-rose-600/25'
                  : 'border-zinc-800 bg-zinc-950 text-zinc-200 hover:border-zinc-700 hover:text-white'
              }`}
            >
              {audioPlaying ? (
                <Volume2 className="h-4 w-4 text-rose-400" />
              ) : (
                <VolumeX className="h-4 w-4 text-zinc-400" />
              )}
              <span>{audioPlaying ? 'Sesi Kapat' : 'Sesi Aç'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobil menü"
            className="border-t border-zinc-900 bg-[#050505] px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-2 text-sm font-medium text-zinc-300">
              {[
                { href: '#biz-kimiz', label: 'Biz Kimiz' },
                { href: '#arsiv', label: 'Arşiv' },
                { href: '#katmanlar', label: 'Katmanlar' },
                { href: '#kripto', label: 'Kripto' },
                { href: '#iletisim', label: 'İletişim' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-2 transition-colors hover:bg-zinc-900 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero Stage: Dark Web Portal Entry with Glowing Crimson KAHBE */}
        <section
          id="ana-sayfa"
          className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-6 py-20"
        >
          <ShadowBackdrop mode={sceneMode} audioActive={audioPlaying} />
          <div className="scanline-overlay pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />

          <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
            <p className="font-mono text-xs tracking-[0.22em] text-zinc-400">
              Dark Web Arşivi · 2019 — 2026
            </p>

            <h1 className="font-display crimson-glow animate-subtle-flicker mt-5 text-[clamp(2.75rem,7.2vw,5.5rem)] font-bold leading-[1.04] tracking-[0.07em] [text-wrap:balance]">
              H4CKED BY
              <span className="mt-1 block">KAHBE</span>
            </h1>

            <p className="font-mono ice-soft-glow mt-7 text-sm font-medium tracking-[0.16em] sm:text-base">
              Darknet / Karanlık Sanal Ortamlar
            </p>

            <div className="font-mono acid-soft-glow mt-5 space-y-1.5 text-sm font-medium tracking-[0.06em] sm:text-base">
              <p>2019’dan Beri Sanalın Derinliklerinde</p>
              <p>Taklit Etme, İzle.</p>
            </div>

            {/* Primary CTA & Scene Mode Switcher */}
            <div className="mt-12 flex flex-col items-center gap-5 sm:flex-row sm:gap-6">
              <a
                href="#arsiv"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-rose-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-rose-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                <span>Karanlık Arşive Gir</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <div
                role="group"
                aria-label="Sahne görünümü"
                className="inline-flex items-center rounded-lg border border-zinc-800/90 bg-zinc-950/85 p-1"
              >
                <button
                  type="button"
                  onClick={() => setSceneMode('noir')}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                    sceneMode === 'noir'
                      ? 'bg-zinc-800 text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Gece Silueti
                </button>
                <button
                  type="button"
                  onClick={() => setSceneMode('crimson')}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                    sceneMode === 'crimson'
                      ? 'bg-zinc-800 text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Kızıl Sis
                </button>
              </div>
            </div>

            {/* Clean unboxed handles including Discord @q1wyn */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 font-mono text-xs text-zinc-400">
              <span>Snapchat: @misukiyan</span>
              <span aria-hidden="true" className="text-zinc-600">
                /
              </span>
              <span>Instagram: @xantivac</span>
              <span aria-hidden="true" className="text-zinc-600">
                /
              </span>
              <span>Discord: @q1wyn</span>
            </div>
          </div>
        </section>

        {/* Section 01: Biz Kimiz (Since 2019, Major Digital Milestones & Official Accounts) */}
        <section
          id="biz-kimiz"
          className="darkweb-grid border-t border-zinc-900 bg-[#050505] py-24 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Narrative */}
              <div className="lg:col-span-6">
                <p className="text-xs font-medium tracking-wide text-rose-500">01. Biz Kimiz</p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                  2019’dan Beri Sanalın Derinliklerinde
                </h2>

                <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-zinc-300 sm:text-base">
                  <p>
                    2019 yılından bu yana sanal dünyanın farklı katmanlarında aktif olarak yer
                    alıyoruz. Yıllar boyunca kapalı topluluklar, karanlık web estetiği, dijital
                    arşivler ve adından söz ettiren büyük icraatlerle kendi çizgimizi ve itibarımızı
                    inşa ettik.
                  </p>
                  <p>
                    Günübirlik heveslerle ortaya çıkıp kaybolan profillerden değiliz; yedi yılı aşkın
                    süredir sanal kültürün hafızasında kalıcı izler bırakıyor, kendi kurallarımızla
                    ilerliyoruz. Bize ulaşabileceğin resmi hesaplar yalnızca aşağıda listelenen üç
                    adrestir.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-zinc-900 pt-6 font-mono text-xs text-zinc-400">
                  <span>Kuruluş: 2019</span>
                  <span aria-hidden="true" className="text-zinc-700">
                    ·
                  </span>
                  <span>7+ Yıl Sanal Tecrübe</span>
                  <span aria-hidden="true" className="text-zinc-700">
                    ·
                  </span>
                  <span>3 Resmi Hesap</span>
                </div>
              </div>

              {/* Right: 2019 - 2026 Timeline of Milestones */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                {TIMELINE_MILESTONES.map((milestone) => (
                  <div
                    key={milestone.year}
                    className="flex flex-col justify-between rounded-xl border border-zinc-800/85 bg-[#0a0a0c] p-5"
                  >
                    <div>
                      <span className="font-mono text-xs font-semibold text-rose-500 tabular-nums">
                        {milestone.year}
                      </span>
                      <h3 className="font-display mt-2 text-base font-semibold text-white">
                        {milestone.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3-Column Official Accounts Grid: Snapchat @misukiyan, Instagram @xantivac, Discord @q1wyn */}
            <div className="mt-14 border-t border-zinc-900 pt-12">
              <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <h3 className="font-display text-xl font-semibold text-white">
                  Resmi İletişim Hesapları
                </h3>
                <p className="font-mono text-xs text-zinc-500">
                  Doğrulanmış tek adresler · Taklitlere itibar etme
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {SOCIAL_ACCOUNTS.map((account) => {
                  const isCopied = copiedId === account.id;
                  const iconStyle =
                    account.id === 'snapchat'
                      ? 'border-amber-400/30 bg-amber-400/10 text-amber-300'
                      : account.id === 'instagram'
                        ? 'border-rose-500/30 bg-rose-500/10 text-rose-400'
                        : 'border-indigo-400/30 bg-indigo-400/10 text-indigo-300';

                  return (
                    <div
                      key={account.id}
                      className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#0b0b0d] p-6 transition-colors duration-150 hover:border-rose-500/40"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${iconStyle}`}
                          >
                            {account.id === 'snapchat' && <SnapchatIcon className="h-5 w-5" />}
                            {account.id === 'instagram' && <InstagramIcon className="h-5 w-5" />}
                            {account.id === 'discord' && <DiscordIcon className="h-5 w-5" />}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopyHandle(account.id, account.handle)}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors duration-150 hover:border-zinc-700 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-400" />
                                <span className="text-emerald-300">Kopyalandı</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 text-zinc-400" />
                                <span>Kopyala</span>
                              </>
                            )}
                          </button>
                        </div>

                        <p className="mt-6 text-xs font-medium text-zinc-400">{account.platform}</p>
                        <p className="font-mono mt-1 text-2xl font-semibold tracking-tight text-white">
                          {account.handle}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{account.note}</p>
                      </div>

                      <div className="mt-7 border-t border-zinc-900 pt-4">
                        {account.id === 'discord' ? (
                          <button
                            type="button"
                            onClick={() => handleCopyHandle('discord-cta', account.handle)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-indigo-300 transition-colors duration-150 hover:text-indigo-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                          >
                            <span>
                              {copiedId === 'discord-cta'
                                ? 'Kopyalandı: @q1wyn'
                                : 'Discord Adını Kopyala'}
                            </span>
                            {copiedId === 'discord-cta' ? (
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        ) : (
                          <a
                            href={account.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-rose-400 transition-colors duration-150 hover:text-rose-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                          >
                            <span>{account.actionLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Dark Web Gizli Dizinler & Hack Yazıları Arşivi */}
        <section id="arsiv" className="border-t border-zinc-900 bg-[#070709] py-24 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            {/* Part A: Dark Web Hidden Dossiers Index */}
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-rose-500">
                02. Karanlık Arşiv ve Dizinler
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                Dark Web Dizinleri ve Siber Yazılar
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-zinc-400 sm:text-base">
                Örtü ağları, .onion mimarisi, PGP güven zinciri, yeraltı forum kültürü ve dijital iz
                analizleri üzerine derlenen karanlık arşiv dosyaları.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              <div className="flex flex-col gap-2.5 lg:col-span-5" role="tablist" aria-label="Arşiv dizinleri">
                {HIDDEN_DOSSIERS.map((dossier) => {
                  const isActive = dossier.id === activeDossier.id;
                  return (
                    <button
                      key={dossier.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveDossierId(dossier.id)}
                      className={`flex flex-col rounded-xl border p-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                        isActive
                          ? 'border-rose-500/60 bg-[#0e0b0d]'
                          : 'border-zinc-800/80 bg-[#0a0a0c] hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 font-mono text-xs">
                        <span className="text-rose-500">{dossier.code}</span>
                        <span className="text-zinc-500">{dossier.topic}</span>
                      </div>
                      <span className="font-display mt-1.5 text-base font-semibold text-white">
                        {dossier.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#0b0b0d] p-6 sm:p-8 lg:col-span-7"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-400">
                    <span className="text-rose-500">{activeDossier.code}</span>
                    <span aria-hidden="true" className="text-zinc-700">
                      ·
                    </span>
                    <span>{activeDossier.topic}</span>
                  </div>
                  <h3 className="font-display mt-3 text-2xl font-bold text-white">
                    {activeDossier.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {activeDossier.summary}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-zinc-900 pt-6 text-sm leading-relaxed text-zinc-300">
                    {activeDossier.details.map((line, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="font-mono text-xs text-rose-500 tabular-nums pt-0.5">
                          0{idx + 1}.
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-7 border-t border-zinc-900 pt-4 font-mono text-xs text-zinc-500">
                  Arşiv Kaydı · Karanlık Ağ ve Siber Kültür Kütüphanesi
                </p>
              </div>
            </div>

            {/* Part B: Full Filterable Hack & Dark Web Articles */}
            <div className="mt-20 border-t border-zinc-900 pt-16">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                    Hack Yazıları ve Derin İncelemeler
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">
                    Herhangi bir başlığa tıklayarak tam metin okuma görünümünü açabilirsin.
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Yazı kategorileri"
                  className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-800/80 bg-zinc-950 p-1"
                >
                  {ARTICLE_CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                          isActive
                            ? 'bg-rose-600 text-white'
                            : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredArticles.map((article) => (
                  <article
                    key={article.id}
                    className="group flex flex-col justify-between rounded-xl border border-zinc-800/85 bg-[#0b0b0d] p-6 transition-colors duration-150 hover:border-zinc-700"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-zinc-400">
                        <span className="text-rose-500 tabular-nums">{article.number}</span>
                        <span aria-hidden="true" className="text-zinc-700">
                          ·
                        </span>
                        <span>{article.category}</span>
                        <span aria-hidden="true" className="text-zinc-700">
                          ·
                        </span>
                        <span>{article.readTime}</span>
                      </div>

                      <h4 className="font-display mt-4 text-xl font-semibold leading-snug tracking-tight text-white transition-colors group-hover:text-rose-400">
                        {article.title}
                      </h4>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {article.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-zinc-900 pt-4">
                      <span className="text-xs text-zinc-500">{article.date}</span>
                      <button
                        type="button"
                        onClick={() => setOpenArticleId(article.id)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:text-rose-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                      >
                        <span>Yazıyı Oku</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: İnternetin Katmanları & Dark Web Sözlüğü */}
        <section
          id="katmanlar"
          className="darkweb-grid border-t border-zinc-900 bg-[#050505] py-24 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-rose-500">
                03. Ağ Haritası ve Kavramlar
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                Yüzeyden Karanlık Ağa: Katman Analizi
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-zinc-400 sm:text-base">
                İnternetin görünmeyen mimarisini katman katman keşfet ve Dark Web literatüründeki
                temel kavramları incele.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <div className="flex flex-col gap-3 lg:col-span-5" role="tablist" aria-label="Ağ katmanları">
                {NETWORK_LAYERS.map((layer) => {
                  const selected = layer.id === activeLayer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveLayerId(layer.id)}
                      className={`flex w-full flex-col rounded-xl border p-5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                        selected
                          ? 'border-rose-500/60 bg-[#0e0b0d]'
                          : 'border-zinc-800/80 bg-[#0a0a0c] hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-xs text-rose-500 tabular-nums">
                          Katman {layer.index}
                        </span>
                        <span className="font-mono text-xs text-zinc-500">{layer.share}</span>
                      </div>
                      <span className="font-display mt-2 text-lg font-semibold text-white">
                        {layer.name}
                      </span>
                      <span className="mt-1 text-xs text-zinc-400">{layer.subtitle}</span>
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#0b0b0d] p-7 sm:p-9 lg:col-span-7"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-400">
                    <span className="text-rose-500 tabular-nums">Katman {activeLayer.index}</span>
                    <span aria-hidden="true" className="text-zinc-700">
                      ·
                    </span>
                    <span>{activeLayer.share}</span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {activeLayer.name}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">{activeLayer.subtitle}</p>

                  <p className="mt-6 text-[15px] leading-relaxed text-zinc-200 sm:text-base">
                    {activeLayer.description}
                  </p>

                  <div className="mt-7 border-t border-zinc-900 pt-6">
                    <h4 className="font-display text-sm font-semibold text-white">
                      Temel Özellikler
                    </h4>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
                      {activeLayer.characteristics.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="font-mono text-xs text-rose-500 tabular-nums pt-0.5">
                            0{idx + 1}.
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-zinc-900 pt-5">
                  <p className="text-xs font-medium text-zinc-500">Gerçeklik Notu</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                    {activeLayer.realityCheck}
                  </p>
                </div>
              </div>
            </div>

            {/* Searchable 12-Term Dark Web & Cyber Glossary */}
            <div className="mt-20 border-t border-zinc-900 pt-16">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                    Dark Web ve Siber Sözlük
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">
                    Karanlık ağlarda ve güvenlik dünyasında en çok kullanılan 12 temel kavram.
                  </p>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={glossaryQuery}
                    onChange={(e) => setGlossaryQuery(e.target.value)}
                    placeholder="Terim ara (örn. PGP, Tor, OPSEC)..."
                    aria-label="Dark Web sözlüğünde terim ara"
                    className="min-h-[42px] w-full rounded-lg border border-zinc-800 bg-[#0b0b0d] pr-4 pl-10 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-rose-500/70 focus:outline-none"
                  />
                </div>
              </div>

              {filteredGlossary.length === 0 ? (
                <div className="mt-8 rounded-xl border border-zinc-900 bg-[#0a0a0c] p-8 text-center text-sm text-zinc-400">
                  “{glossaryQuery}” ile eşleşen bir kavram bulunamadı.
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-zinc-900 pt-8 md:grid-cols-2 lg:grid-cols-3">
                  {filteredGlossary.map((entry) => (
                    <div key={entry.term} className="border-b border-zinc-900/90 pb-6">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-mono text-base font-semibold text-white">
                          {entry.term}
                        </h4>
                        <span className="text-xs text-rose-400/90">{entry.category}</span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {entry.definition}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Section 04: Kripto Laboratuvarı, Gece Notları & Atmosfer Sesi */}
        <section id="kripto" className="border-t border-zinc-900 bg-[#070709] py-24 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-medium tracking-wide text-rose-500">
                  04. Kripto ve Atmosfer
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                  Karanlık Araçlar ve Gece Sesi
                </h2>
              </div>

              {/* Interactive Quote Switcher */}
              <div className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#0b0b0d] p-5 lg:w-[450px]">
                <p className="font-display text-base font-medium leading-snug text-zinc-100">
                  “{activeQuote.text}”
                </p>
                <div className="mt-4 flex items-center justify-between gap-4 border-t border-zinc-900 pt-3">
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {activeQuote.tag}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={prevQuote}
                      aria-label="Önceki söz"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextQuote}
                      aria-label="Sonraki söz"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Client-Side Crypto Encoder / Decoder */}
            <div className="mt-12">
              <CryptoLab />
            </div>

            {/* Interactive Ambient Soundscape Bar */}
            <div className="mt-8 rounded-xl border border-zinc-800/80 bg-[#0b0b0d] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-md">
                  <h3 className="font-display text-lg font-semibold text-white">Atmosfer Sesi</h3>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Arşivde gezinirken arka planda çalacak karanlık ses dokusunu anlık seçebilirsin.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div
                    role="group"
                    aria-label="Ses atmosferi seçenekleri"
                    className="flex flex-wrap items-center gap-1.5 rounded-lg border border-zinc-800/80 bg-zinc-950 p-1.5"
                  >
                    {AUDIO_PRESETS.map((preset) => {
                      const selected = audioPreset === preset.id && audioPlaying;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handlePresetChange(preset.id)}
                          className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                            selected
                              ? 'bg-rose-600 text-white'
                              : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-3 pl-1">
                    <AudioBars active={audioPlaying} barCount={10} />
                    <button
                      type="button"
                      onClick={toggleAudio}
                      className="min-h-[38px] rounded-lg border border-zinc-800 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                    >
                      {audioPlaying ? 'Durdur' : 'Başlat'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 05: İletişim */}
        <section id="iletisim" className="border-t border-zinc-900 bg-[#050505] py-24 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-medium tracking-wide text-rose-500">05. İletişim</p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                  Ulaşmak İsteyenler İçin
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-zinc-400 sm:text-base">
                  2019’dan bu yana çizgisini bozmayan resmi hesaplarımızdan doğrudan iletişime
                  geçebilirsin.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="https://www.snapchat.com/add/misukiyan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-zinc-800 bg-[#0b0b0d] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors duration-150 hover:border-amber-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  <SnapchatIcon className="h-4 w-4 text-amber-300" />
                  <span className="font-mono">@misukiyan</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyHandle('contact-discord', '@q1wyn')}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-zinc-800 bg-[#0b0b0d] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors duration-150 hover:border-indigo-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                >
                  <DiscordIcon className="h-4 w-4 text-indigo-300" />
                  <span className="font-mono">
                    {copiedId === 'contact-discord' ? 'Kopyalandı: @q1wyn' : '@q1wyn'}
                  </span>
                </button>

                <a
                  href="https://www.instagram.com/xantivac/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-rose-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span className="font-mono">@xantivac</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-900 bg-[#050505] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>© 2019–2026 Kahbe</span>
            <span aria-hidden="true" className="text-zinc-700">
              ·
            </span>
            <span className="font-mono text-zinc-400">@misukiyan</span>
            <span aria-hidden="true" className="text-zinc-700">
              /
            </span>
            <span className="font-mono text-zinc-400">@xantivac</span>
            <span aria-hidden="true" className="text-zinc-700">
              /
            </span>
            <span className="font-mono text-zinc-400">@q1wyn</span>
          </div>

          <a
            href="#ana-sayfa"
            className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <span>Yukarı Çık</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>

      {/* Full-Text Article Reader Modal */}
      <ArticleModal
        article={openArticle}
        onClose={() => setOpenArticleId(null)}
        onPrev={handlePrevArticle}
        onNext={handleNextArticle}
      />
    </div>
  );
}
