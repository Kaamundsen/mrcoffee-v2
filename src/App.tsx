import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  Droplets, 
  Clock, 
  ShieldCheck, 
  Users, 
  Play, 
  ChevronRight, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Kaffemaskiner', href: '#machines' },
    { name: 'Vannmaskiner', href: '#water' },
    { name: 'Kaffeprodukter', href: '#coffee' },
    { name: 'Service', href: '#service' },
    { name: 'Om oss', href: '#about' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-coffee-900 rounded-lg flex items-center justify-center">
            <Coffee className="text-coffee-100" size={24} />
          </div>
          <span className="text-2xl font-display font-bold tracking-tighter text-coffee-900">MrCoffe</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-coffee-700 hover:text-coffee-900 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-coffee-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-coffee-800 transition-all shadow-lg shadow-coffee-900/10">
            Be om tilbud
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-coffee-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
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
            className="absolute top-full left-0 right-0 bg-white border-t border-coffee-100 p-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium text-coffee-700"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-coffee-900 text-white px-6 py-4 rounded-xl text-center font-semibold mt-4">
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
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern office" 
          className="w-full h-full object-cover opacity-10"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-50/50 via-coffee-50 to-coffee-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 bg-coffee-200 text-coffee-800 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            Premium Kaffeløsninger for Bedrifter
          </span>
          <h1 className="text-5xl lg:text-7xl font-bold text-coffee-900 leading-[1.1] mb-8">
            Bedre kaffe gir <br />
            <span className="text-coffee-500 italic">bedre arbeidsdager.</span>
          </h1>
          <p className="text-xl text-coffee-700 mb-10 max-w-lg leading-relaxed">
            Vi leverer markedets beste kaffemaskiner til norske kontorer. Med 16 års erfaring og lynrask service sørger vi for at kaffekoppen alltid er perfekt.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-coffee-900 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-coffee-800 transition-all flex items-center justify-center gap-2 group">
              Se våre maskiner
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white border border-coffee-200 text-coffee-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-coffee-100 transition-all">
              Kontakt oss
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-coffee-300/20 rounded-full blur-3xl"></div>
          <img 
            src="https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=1000" 
            alt="Premium Espresso Machine" 
            className="relative z-10 w-full h-auto rounded-3xl shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden lg:block border border-coffee-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-xs text-coffee-500 font-bold uppercase tracking-wider">Servicegaranti</p>
                <p className="text-lg font-bold text-coffee-900">Innen 1–2 timer</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const TrustIndicators = () => {
  const stats = [
    { icon: <Clock size={32} />, label: 'Erfaring', value: '16 år', sub: 'I bransjen' },
    { icon: <Coffee size={32} />, label: 'Installasjoner', value: '4000+', sub: 'Kaffemaskiner' },
    { icon: <ShieldCheck size={32} />, label: 'Service', value: '1–2 t', sub: 'Responstid' },
    { icon: <Users size={32} />, label: 'Kunder', value: '1500+', sub: 'Fornøyde bedrifter' },
  ];

  return (
    <section className="py-20 bg-white">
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
              <p className="text-coffee-400 text-sm mt-1">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductGrid = ({ title, subtitle, products, id, type = 'machine' }) => {
  return (
    <section id={id} className="py-24 bg-coffee-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 mb-6">{title}</h2>
            <p className="text-lg text-coffee-600">{subtitle}</p>
          </div>
          <button className="flex items-center gap-2 text-coffee-900 font-bold hover:gap-4 transition-all">
            Se alle produkter <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden border border-coffee-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[4/5] overflow-hidden bg-coffee-100 relative group">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                {product.tag && (
                  <span className="absolute top-4 left-4 bg-coffee-900 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {product.tag}
                  </span>
                )}
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs text-coffee-400 font-bold uppercase tracking-widest mb-1">{product.category}</p>
                    <h3 className="text-2xl font-bold text-coffee-900">{product.name}</h3>
                  </div>
                </div>
                <ul className="space-y-2 mb-8">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-coffee-600">
                      <CheckCircle2 size={16} className="text-coffee-400" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-4 border border-coffee-200 rounded-xl font-bold text-coffee-900 hover:bg-coffee-900 hover:text-white transition-all">
                  Les mer
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const VideoSection = () => {
  return (
    <section id="service" className="py-24 bg-coffee-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-coffee-800/50 skew-x-12 translate-x-1/4"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-coffee-400 font-bold uppercase tracking-widest text-sm mb-6 block">Service & Vedlikehold</span>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">Vi passer på <br />maskinen din.</h2>
            <p className="text-xl text-coffee-300 mb-10 leading-relaxed">
              Våre teknikere er alltid i nærheten. Vi tilbyr opplæringsvideoer og rask support slik at du aldri går tom for kaffe.
            </p>
            <div className="space-y-6">
              {[
                'Daglig renhold på 5 minutter',
                'Automatisk påfyll av bønner og melk',
                'Teknisk support via video og telefon',
                'Servicebesøk innen 2 timer'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-coffee-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={14} className="text-white" />
                  </div>
                  <span className="text-lg text-coffee-100">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative group cursor-pointer">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1556742049-02e50f92f99d?auto=format&fit=crop&q=80&w=1200" 
                alt="Service technician" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                referrerPolicy="no-referrer"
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

const ContactSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-coffee-100 rounded-[3rem] overflow-hidden grid lg:grid-cols-2">
          <div className="p-12 lg:p-20">
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 mb-8">Klar for bedre kaffe på kontoret?</h2>
            <p className="text-lg text-coffee-700 mb-12">
              Fyll ut skjemaet, så kontakter vi deg for en uforpliktende prat og en gratis smaksprøve.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-coffee-900 shadow-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-coffee-500 font-bold uppercase tracking-wider">Ring oss</p>
                  <p className="text-xl font-bold text-coffee-900">+47 22 33 44 55</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-coffee-900 shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-coffee-500 font-bold uppercase tracking-wider">E-post</p>
                  <p className="text-xl font-bold text-coffee-900">post@mrcoffe.no</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-12 lg:p-20 shadow-2xl">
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
    <footer className="bg-coffee-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <Coffee className="text-coffee-900" size={24} />
              </div>
              <span className="text-2xl font-display font-bold tracking-tighter">MrCoffe</span>
            </div>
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
            <h4 className="font-bold text-lg mb-8">Hovedkontor</h4>
            <ul className="space-y-4 text-coffee-400">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>Kaffegata 1, <br />0123 Oslo, Norge</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="flex-shrink-0" />
                <span>+47 22 33 44 55</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="flex-shrink-0" />
                <span>post@mrcoffe.no</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-coffee-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-coffee-500 text-sm">
          <p>© 2026 MrCoffe AS. Alle rettigheter reservert.</p>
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
  const coffeeMachines = [
    {
      name: 'Espresso Pro X1',
      category: 'Helautomatisk',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=800',
      tag: 'Bestselger',
      features: ['100 kopper per dag', 'Touchskjerm', 'Integrert melkesystem']
    },
    {
      name: 'Office Master 500',
      category: 'Filterkaffe',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800',
      features: ['Lynrask trakting', 'Termokanne', 'Enkel rengjøring']
    },
    {
      name: 'Barista Elite',
      category: 'Manuell / Hybrid',
      image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=800',
      features: ['Profesjonell kvalitet', 'Doble kverner', 'Presis temperatur']
    }
  ];

  const waterMachines = [
    {
      name: 'Aqua Pure Desk',
      category: 'Bordmodell',
      image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=800',
      tag: 'Nyhet',
      features: ['Kaldt & kullsyre', 'UV-rensing', 'Kompakt design']
    },
    {
      name: 'Aqua Tower Pro',
      category: 'Gulvmodell',
      image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&q=80&w=800',
      features: ['Høy kapasitet', 'Berøringsfri', 'Rustfritt stål']
    },
    {
      name: 'Aqua Sparkle',
      category: 'Innebygd',
      image: 'https://images.unsplash.com/photo-1560012057-4372e14c5085?auto=format&fit=crop&q=80&w=800',
      features: ['Skjult installasjon', 'Premium kran', 'Ekstra mye kullsyre']
    }
  ];

  const coffeeProducts = [
    {
      name: 'Oslo Roast',
      category: 'Hele bønner',
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800',
      tag: 'Signatur',
      features: ['Mørkbrent', 'Sjokolade-noter', '100% Arabica']
    },
    {
      name: 'Morning Breeze',
      category: 'Hele bønner',
      image: 'https://images.unsplash.com/photo-1580933073521-dc49ac0d4e6a?auto=format&fit=crop&q=80&w=800',
      features: ['Mellombrent', 'Fruktig aroma', 'Fairtrade sertifisert']
    },
    {
      name: 'Decaf Delight',
      category: 'Hele bønner',
      image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&q=80&w=800',
      features: ['Koffeinfri', 'Full smak', 'Naturlig prosess']
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustIndicators />
      
      <ProductGrid 
        id="machines"
        title="Kaffemaskiner for ethvert behov" 
        subtitle="Vi har plukket ut de beste maskinene fra verdens ledende produsenter, tilpasset norske kontorer."
        products={coffeeMachines}
      />

      <ProductGrid 
        id="water"
        title="Friskt vann hele dagen" 
        subtitle="Hold de ansatte hydrert med våre moderne vannmaskiner som leverer iskaldt vann med og uten kullsyre."
        products={waterMachines}
      />

      <VideoSection />

      <ProductGrid 
        id="coffee"
        title="Våre kaffeprodukter" 
        subtitle="Kvalitetskaffe brent med kjærlighet. Vi leverer ferske bønner direkte til deres kontor."
        products={coffeeProducts}
      />

      <ContactSection />
      <Footer />
    </div>
  );
}
