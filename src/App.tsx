import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  Clock, 
  Droplets,
  ShieldCheck, 
  Users, 
  Play, 
  ChevronRight, 
  ChevronDown,
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin,
  CheckCircle2
} from 'lucide-react';

// --- Components ---

const productSubLinks = [
  { name: 'Kaffemaskiner', href: '#produkter' },
  { name: 'Kaffetraktere', href: '#produkter' },
  { name: 'Vannmaskiner', href: '#produkter' },
  { name: 'Kaffe og tilbehør', href: '#kaffe-og-sortiment' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) setMobileProductsOpen(false);
  }, [isMobileMenuOpen]);

  const mainNavLinks = [
    { name: 'Hjem', href: '#' },
    { name: 'Service', href: '#service' },
    { name: 'Om oss', href: '#about' },
    { name: 'Bærekraft', href: '#sustainability' },
    { name: 'Bestilling', href: '#bestilling-info' },
    { name: 'Kontakt', href: '#kontakt' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center gap-4">
        <a href="#" className="flex items-center shrink-0 py-1" aria-label="Mr. Coffee – hjem">
          <img
            src="/images/MrCoffee_Logo.svg"
            alt="Mr. Coffee"
            className={`w-auto origin-left transition-[height] duration-300 ease-out ${
              isScrolled ? 'h-[2.875rem] md:h-[3.1625rem]' : 'h-16 md:h-[4.75rem] lg:h-[5.25rem]'
            }`}
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 justify-end flex-1 min-w-0">
          {mainNavLinks[0] && (
            <a
              href={mainNavLinks[0].href}
              className="text-[10px] xl:text-[11px] font-semibold uppercase tracking-[0.2em] text-coffee-700 hover:text-coffee-900 transition-colors whitespace-nowrap shrink-0"
            >
              {mainNavLinks[0].name}
            </a>
          )}

          <div className="relative group shrink-0">
            <button
              type="button"
              className="flex items-center gap-1.5 text-[10px] xl:text-[11px] font-semibold uppercase tracking-[0.2em] text-coffee-700 hover:text-coffee-900 transition-colors whitespace-nowrap py-2"
              aria-expanded="false"
              aria-haspopup="true"
            >
              Produkter
              <ChevronDown size={14} className="opacity-70 transition-transform duration-200 group-hover:rotate-180 shrink-0" aria-hidden />
            </button>
            <div
              className="absolute top-full left-1/2 z-50 pt-2 -translate-x-1/2 opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto transition-all duration-200"
              role="menu"
            >
              <div className="rounded-xl border border-coffee-100 bg-white py-2 shadow-xl min-w-[13.5rem]">
                {productSubLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block px-4 py-2.5 text-sm text-coffee-700 hover:bg-coffee-50 hover:text-coffee-900 transition-colors"
                    role="menuitem"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {mainNavLinks.slice(1).map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[10px] xl:text-[11px] font-semibold uppercase tracking-[0.2em] text-coffee-700 hover:text-coffee-900 transition-colors whitespace-nowrap shrink-0"
            >
              {link.name}
            </a>
          ))}

          <button
            type="button"
            className="shrink-0 bg-coffee-900 text-white px-6 py-2.5 rounded-full text-[10px] xl:text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-coffee-800 transition-all shadow-lg shadow-coffee-900/10 ml-2"
          >
            Be om tilbud
          </button>
        </div>

        {/* Mobile Toggle */}
        <button type="button" className="lg:hidden text-coffee-900 shrink-0" aria-label={isMobileMenuOpen ? 'Lukk meny' : 'Åpne meny'} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-coffee-100 p-6 lg:hidden shadow-xl max-h-[min(80vh,calc(100dvh-5rem))] overflow-y-auto"
          >
            <div className="flex flex-col gap-1">
              <a
                href="#"
                className="text-sm font-semibold uppercase tracking-[0.2em] text-coffee-700 py-3"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Hjem
              </a>
              <button
                type="button"
                className="flex w-full items-center justify-between text-sm font-semibold uppercase tracking-[0.2em] text-coffee-700 py-3 text-left"
                onClick={() => setMobileProductsOpen((o) => !o)}
                aria-expanded={mobileProductsOpen}
              >
                Produkter
                <ChevronDown size={18} className={`shrink-0 transition-transform ${mobileProductsOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {mobileProductsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden pl-3 border-l-2 border-coffee-200 ml-1"
                  >
                    <div className="flex flex-col gap-2 pb-3 pt-1">
                      {productSubLinks.map((link) => (
                        <a
                          key={link.name}
                          href={link.href}
                          className="text-base text-coffee-600 hover:text-coffee-900 py-1"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {link.name}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {mainNavLinks.slice(1).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold uppercase tracking-[0.2em] text-coffee-700 py-3"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button
                type="button"
                className="bg-coffee-900 text-white px-6 py-4 rounded-xl text-center text-sm font-semibold uppercase tracking-[0.18em] mt-4"
              >
                Be om tilbud
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative flex items-center overflow-hidden pt-36 pb-16 md:pt-44 md:pb-20 lg:pt-52 lg:pb-28 min-h-0">
      <div className="absolute inset-0 z-0 min-h-full">
        <img 
          src="/images/baerekraft-bakgrunn_2.jpeg" 
          alt="" 
          className="w-full h-full min-h-[28rem] object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-50/50 via-coffee-50 to-coffee-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 lg:gap-14 items-center relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:py-2"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#b08d6d] mb-6">
            Premium kaffeløsninger for bedrifter
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold text-coffee-900 leading-[1.1] mb-8">
            Bedre kaffe gir <br />
            <span className="text-coffee-500 italic">bedre arbeidsdager</span>
          </h1>
          <p className="text-xl text-coffee-700 mb-10 max-w-lg leading-relaxed">
            Vi leverer kaffemaskiner og drikkeløsninger til norske kontorer – med 17 års erfaring og rask
            service som sørger for at kaffekoppen alltid er som den skal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#produkter"
              className="bg-coffee-900 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-coffee-800 transition-all flex items-center justify-center gap-2 group"
            >
              Se våre maskiner
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="bg-white border border-coffee-200 text-coffee-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-coffee-100 transition-all">
              Kontakt oss
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative w-full flex justify-center md:justify-end md:items-stretch"
        >
          <div
            className="relative z-10 w-full max-w-[24rem] sm:max-w-[26.5rem] md:max-w-[29rem] lg:max-w-[31.25rem] rounded-3xl shadow-2xl overflow-hidden mx-auto md:mx-0 md:ml-auto md:mr-0
              h-[min(29rem,calc(100vw-3rem))] sm:h-[31.25rem] md:h-[34rem] lg:h-[36.5rem]"
          >
            <img 
              src="/images/hero-kontor.jpg" 
              alt="Kaffeløsning på kontor" 
              className="w-full h-full object-cover object-right"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const TrustIndicators = () => {
  const stats = [
    { icon: <Clock size={32} />, label: 'Erfaring', value: '17 år', sub: 'i bransjen' },
    { icon: <Coffee size={32} />, label: 'Installasjoner', value: '4000+', sub: 'i Norge' },
    { icon: <Users size={32} />, label: 'Kunder', value: '1500+', sub: 'Fornøyde kunder' },
    { icon: <ShieldCheck size={32} />, label: 'Service', value: 'Rask', sub: '1-2 timer' },
  ];

  return (
    <section className="py-20 bg-white scroll-mt-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-coffee-100 text-coffee-600 mb-6 group-hover:bg-coffee-900 group-hover:text-white transition-all duration-300">
                {stat.icon}
              </div>
              <h3 className="text-4xl font-bold text-coffee-900 mb-1">{stat.value}</h3>
              <p className="text-coffee-500 font-medium uppercase tracking-widest text-xs">{stat.label}</p>
              {stat.sub ? (
                <p className="text-coffee-400 text-sm mt-1">{stat.sub}</p>
              ) : null}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProdukterSection = () => {
  const categoryCards = [
    {
      title: 'Kaffemaskiner',
      description: 'Kaffemaskiner for den perfekte koppen',
      image: '/images/produkt-kaffemaskin.jpg',
      icon: Coffee,
      href: '#produkter',
      buttonText: 'Se kaffemaskiner',
    },
    {
      title: 'Kaffetraktere',
      description: 'Tradisjonell trakting for store og små kontorer',
      image: '/images/produkt-kaffetrakter.jpg',
      icon: Clock,
      href: '#produkter',
      buttonText: 'Se kaffetraktere',
    },
    {
      title: 'Vannmaskiner',
      description: 'Friskt, kaldt vann – med og uten kullsyre.',
      image: '/images/produkt-vannmaskin.jpg',
      icon: Droplets,
      href: '#produkter',
      buttonText: 'Se vannmaskiner',
    },
  ] as const;

  return (
    <section id="produkter" className="scroll-mt-28">
      <div className="bg-dark-jungle text-white py-20 lg:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <span className="text-emerald-100/80 font-bold uppercase tracking-[0.25em] text-xs mb-5 block">
            Produkter og løsninger
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight max-w-4xl">
            Kaffeløsninger tilpasset din bedrift
          </h2>
          <p className="text-lg md:text-xl text-white/85 leading-relaxed max-w-3xl mb-14 lg:mb-16">
            Vi leverer kaffemaskiner og drikkeløsninger til kontorer og arbeidsplasser. Enten dere
            er 20 ansatte eller flere, finner vi en løsning som passer behovet deres.
          </p>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {categoryCards.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="rounded-3xl overflow-hidden border border-white/10 bg-white/[0.06] backdrop-blur-sm shadow-xl"
                >
                  <div className="aspect-[4/3] relative bg-black/20">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="absolute inset-0 h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-4 text-emerald-100">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                        <Icon size={22} strokeWidth={1.75} />
                      </span>
                      <h3 className="text-xl font-bold tracking-tight">{cat.title}</h3>
                    </div>
                    <p className="text-white/75 leading-relaxed mb-6 min-h-[3rem]">{cat.description}</p>
                    <a
                      href={cat.href}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-white/20 transition-colors"
                    >
                      {cat.buttonText}
                      <ChevronRight size={18} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const KaffeOgSortimentSection = () => (
  <section id="kaffe-og-sortiment" className="py-24 bg-coffee-50 scroll-mt-28 border-t border-coffee-200/60">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <span className="text-coffee-500 font-bold uppercase tracking-widest text-sm mb-4 block">
            Utvalg
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 mb-8">
            Kaffe, tilbehør og våre anbefalinger
          </h2>
          <div className="max-w-2xl space-y-5 text-lg text-coffee-600 leading-relaxed">
            <p>
              Vi har samlet kaffe, te, kakao og tilbehør fra leverandører vi vet leverer kvalitet – så
              dere enkelt finner det som passer deres arbeidsplass.
            </p>
            <a
              href="#kontakt"
              className="inline-flex items-center gap-2 text-coffee-900 font-bold hover:gap-3 transition-all"
            >
              Se alle produkter
              <ChevronRight size={20} />
            </a>
          </div>
        </div>
        <div className="order-first lg:order-none">
          <div className="aspect-[4/5] max-h-[32rem] mx-auto w-full max-w-lg lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border border-coffee-100 bg-coffee-100">
            <img
              src="/images/mikrobrennerier.jpg"
              alt="Kafferisting og kvalitetskontroll"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const VideoSection = () => {
  return (
    <section id="service" className="py-24 bg-coffee-900 text-white overflow-hidden relative scroll-mt-28">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-coffee-800/50 skew-x-12 translate-x-1/4"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-coffee-400 font-bold uppercase tracking-widest text-sm mb-6 block">
              Service & vedlikehold
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Vi passer på at det alltid fungerer
            </h2>
            <p className="text-xl text-coffee-300 mb-10 leading-relaxed">
              Våre teknikere er alltid i nærheten. De fleste henvendelser løses raskt – ofte samme dag.
            </p>
            <div className="space-y-6">
              {[
                'Enkelt daglig vedlikehold',
                'Support via telefon og video',
                'Planlagt service og oppfølging',
                'Rask utrykning ved behov',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-coffee-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={14} className="text-white" />
                  </div>
                  <span className="text-lg text-coffee-100">{item}</span>
                </div>
              ))}
            </div>
            <a
              href="#kontakt"
              className="inline-flex mt-10 items-center justify-center gap-2 rounded-full bg-white text-coffee-900 px-8 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-coffee-100 transition-colors shadow-lg"
            >
              Se hvordan det fungerer
              <ChevronRight size={18} />
            </a>
          </div>

          <div className="relative group cursor-pointer">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="/images/mikrobrennerier.jpg" 
                alt="Kafferisting og kvalitetskontroll" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-coffee-900 shadow-xl group-hover:scale-110 transition-transform">
                  <Play size={32} fill="currentColor" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-coffee-500 p-8 rounded-2xl shadow-xl hidden md:block">
              <p className="text-sm font-bold uppercase tracking-widest text-coffee-100 mb-2">Se video</p>
              <p className="text-xl font-bold">Slik fungerer vår service</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SustainabilitySection = () => {
  return (
    <section id="sustainability" className="relative py-28 lg:py-36 scroll-mt-28 overflow-hidden min-h-[28rem]">
      <div className="absolute inset-0 z-0">
        <img
          src="/images/baerekraft-bakgrunn_2.jpeg"
          alt=""
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(34, 197, 94, 0.14) 0%, rgba(62, 39, 35, 0.45) 38%, rgba(26, 15, 12, 0.88) 72%, rgba(8, 5, 4, 0.96) 100%)',
          }}
        />
      </div>
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-white grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <div className="lg:py-4">
          <span className="text-emerald-100/90 font-bold uppercase tracking-[0.25em] text-xs mb-5 block">
            Bærekraft
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Ansvarlige valg fra bønne til kopp
          </h2>
          <p className="text-lg text-coffee-100/90 leading-relaxed max-w-xl">
            Vi velger leverandører med dokumentert miljøprofil og hjelper kundene våre med løsninger
            som varer lenger og bruker ressursene smartere.
          </p>
          <p className="mt-6 text-lg font-semibold text-white/95">Miljøfyrtårn-sertifisert</p>
          <a
            href="#sustainability"
            className="inline-flex mt-10 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
          >
            Les mer
          </a>
        </div>
        <div className="flex justify-center lg:justify-end lg:py-4">
          <img
            src="/images/miljofyrtarn-sertifisert-virksomhet-vertikal-RGB.svg"
            alt="Miljøfyrtårn – sertifisert virksomhet"
            className="h-48 md:h-56 lg:h-64 w-auto drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 lg:py-28 bg-coffee-50 scroll-mt-28 border-t border-coffee-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="aspect-[4/5] max-h-[32rem] rounded-3xl overflow-hidden shadow-2xl border border-coffee-100 bg-coffee-100">
              <img
                src="/images/om-oss-kaffekopp.jpg"
                alt="Kaffe servert på Mr. Coffee"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <span className="text-[#b08d6d] font-bold uppercase tracking-[0.2em] text-xs mb-4 block">
                Om oss
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 mb-6 leading-tight">
                Norsk kaffe for norske arbeidsplasser
              </h2>
              <div className="space-y-5 text-lg text-coffee-600 leading-relaxed">
                <p>
                  Mr Coffee er et 100 % norskeid selskap med over 17 års erfaring innen
                  kaffeløsninger.
                </p>
                <p>
                  Vi serverer i dag over 70.000 kopper varm drikke hver dag – til fornøyde kunder
                  over hele landet.
                </p>
              </div>
            </div>
            <a
              href="#about"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-coffee-900 text-white px-8 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-coffee-800 transition-colors shadow-lg shadow-coffee-900/15"
            >
              Les mer
              <ChevronRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const BestillingIntroSection = () => {
  const points = [
    'Enkelt å bestille det dere trenger',
    'Samme kvalitet og leveranser som før',
    'Fleksibilitet på volum og produkter',
  ];
  return (
    <section id="bestilling-info" className="py-20 lg:py-24 bg-white scroll-mt-28 border-t border-coffee-100">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <span className="text-[#b08d6d] font-bold uppercase tracking-[0.2em] text-xs mb-4 block">
          Bestilling
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-coffee-900 mb-5">For eksisterende kunder</h2>
        <p className="text-lg text-coffee-600 leading-relaxed mb-10">
          Her bestiller dere påfyll av kaffe, te, kakao og tilbehør.
        </p>
        <ul className="text-left max-w-xl mx-auto space-y-3 mb-10 text-coffee-700">
          {points.map((item, i) => (
            <li key={i} className="flex gap-3">
              <CheckCircle2 className="text-[#b08d6d] shrink-0 mt-0.5" size={20} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <a
          href="#bestilling"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-coffee-900 text-white px-8 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-coffee-800 transition-colors shadow-lg shadow-coffee-900/15"
        >
          Gå til bestilling
          <ChevronRight size={18} />
        </a>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-coffee-100 rounded-[3rem] overflow-hidden grid lg:grid-cols-2">
          <div id="kontakt" className="p-12 lg:p-20 scroll-mt-28">
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 mb-8">Klar for bedre kaffe på kontoret?</h2>
            <p className="text-lg text-coffee-700 mb-12">
              Ta kontakt for en uforpliktende prat og smaksprøve.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-coffee-900 shadow-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-coffee-500 font-bold uppercase tracking-wider">Ring oss</p>
                  <a
                    href="tel:+4764866800"
                    className="text-xl font-bold text-coffee-900 hover:text-coffee-700 transition-colors"
                  >
                    64 86 68 00
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-coffee-900 shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-coffee-500 font-bold uppercase tracking-wider">E-post</p>
                  <a
                    href="mailto:post@mrcoffee.no"
                    className="text-xl font-bold text-coffee-900 hover:text-coffee-700 transition-colors"
                  >
                    post@mrcoffee.no
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-coffee-900 shadow-sm shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-coffee-500 font-bold uppercase tracking-wider">Besøk oss</p>
                  <p className="text-xl font-bold text-coffee-900 leading-snug">
                    Gneisveien 2, 1914 Ytre Enebakk
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div id="bestilling" className="bg-white p-12 lg:p-20 shadow-2xl scroll-mt-28">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-coffee-700 uppercase tracking-wider">Navn</label>
                  <input type="text" className="w-full px-4 py-4 bg-coffee-50 border border-coffee-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-coffee-400" placeholder="Ola Nordmann" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-coffee-700 uppercase tracking-wider">Bedrift</label>
                  <input type="text" className="w-full px-4 py-4 bg-coffee-50 border border-coffee-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-coffee-400" placeholder="Bedrift AS" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-coffee-700 uppercase tracking-wider">E-post</label>
                <input type="email" className="w-full px-4 py-4 bg-coffee-50 border border-coffee-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-coffee-400" placeholder="ola@bedrift.no" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-coffee-700 uppercase tracking-wider">Melding</label>
                <textarea className="w-full px-4 py-4 bg-coffee-50 border border-coffee-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-coffee-400 h-32" placeholder="Fortell oss litt om deres behov..."></textarea>
              </div>
              <button className="w-full py-5 bg-coffee-900 text-white rounded-xl font-bold text-lg hover:bg-coffee-800 transition-all shadow-xl shadow-coffee-900/20">
                Send forespørsel
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="relative bg-coffee-900 text-white pt-20 pb-10 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/45 via-coffee-950/35 to-transparent"
        aria-hidden
      />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="inline-block mb-8" aria-label="Mr. Coffee – hjem">
              <img
                src="/images/MrCoffee_Logo.svg"
                alt="Mr. Coffee"
                className="h-14 w-auto md:h-16 drop-shadow-[0_4px_28px_rgba(0,0,0,0.55)]"
              />
            </a>
            <p className="text-coffee-400 leading-relaxed">
              Norges ledende leverandør av kaffeløsninger til bedrifter siden 2010. Kvalitet, service og lidenskap i hver kopp.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-8">Produkter</h4>
            <ul className="space-y-4 text-coffee-400">
              <li><a href="#" className="hover:text-white transition-colors">Kaffemaskiner</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Vannmaskiner</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kaffebønner</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tilbehør</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Selskapet</h4>
            <ul className="space-y-4 text-coffee-400">
              <li><a href="#" className="hover:text-white transition-colors">Om oss</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Service & Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kontakt oss</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Personvern</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-8">Kontakt</h4>
            <ul className="space-y-5 text-coffee-400">
              <li className="flex items-start gap-3">
                <Phone size={20} className="mt-1 flex-shrink-0" />
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-coffee-500 mb-1">
                    Ring oss
                  </span>
                  <a href="tel:+4764866800" className="hover:text-white transition-colors">
                    64 86 68 00
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={20} className="mt-1 flex-shrink-0" />
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-coffee-500 mb-1">
                    E-post
                  </span>
                  <a href="mailto:post@mrcoffee.no" className="hover:text-white transition-colors">
                    post@mrcoffee.no
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-coffee-500 mb-1">
                    Besøk oss
                  </span>
                  Gneisveien 2, 1914 Ytre Enebakk
                </span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-coffee-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-coffee-500 text-sm">
          <p>© 2026 Mr Coffee AS. Alle rettigheter reservert.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">LinkedIn</a>
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustIndicators />
      
      <ProdukterSection />
      <KaffeOgSortimentSection />

      <VideoSection />

      <AboutSection />
      <SustainabilitySection />
      <BestillingIntroSection />

      <ContactSection />
      <Footer />
    </div>
  );
}
