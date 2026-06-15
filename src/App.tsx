import { useState, useEffect, useRef } from 'react';
import {
  Phone,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Star,
  Package,
  Truck,
  Shield,
  Clock,
  TrendingUp,
  Award,
  MessageCircle,
  Mail,
  Send,
  Facebook,
  Instagram,
  Twitter,
  ArrowRight,
  CheckCircle,
  Utensils,
  Sparkles,
  Home,
  ShoppingBag,
} from 'lucide-react';

// ─── Brand tokens (inline to guarantee rendering) ───────────────────────────
const COLOR = {
  primary: '#0F2747',
  primaryDark: '#081423',
  gold: '#C89B3C',
  copper: '#B87333',
  silver: '#C0C0C0',
  light: '#F5F7FA',
  white: '#FFFFFF',
} as const;

// ─── Pexels image bank ───────────────────────────────────────────────────────
// All images are from Pexels (free license). Replace with actual product photos.
// Required sizes noted in comments.
const IMG = {
  // Hero background — 1920 × 1080 px
  heroBg: 'https://images.pexels.com/photos/7518776/pexels-photo-7518776.jpeg?auto=compress&cs=tinysrgb&w=1920',
  
  // About section — 700 × 900 px
  about: 'https://images.pexels.com/photos/4252137/pexels-photo-4252137.jpeg?auto=compress&cs=tinysrgb&w=700',

  // Product category cards — 600 × 400 px each
  copper:   'https://images.pexels.com/photos/33888100/pexels-photo-33888100.jpeg?auto=compress&cs=tinysrgb&w=600',
  brass:    'https://images.pexels.com/photos/774378/pexels-photo-774378.jpeg?auto=compress&cs=tinysrgb&w=600',
  steel:    'https://images.pexels.com/photos/35041907/pexels-photo-35041907.jpeg?auto=compress&cs=tinysrgb&w=600',
  aluminum: 'https://images.pexels.com/photos/10676874/pexels-photo-10676874.jpeg?auto=compress&cs=tinysrgb&w=600',
  pooja:    'https://images.pexels.com/photos/14834183/pexels-photo-14834183.jpeg?auto=compress&cs=tinysrgb&w=600',
  home:     'https://images.pexels.com/photos/19599328/pexels-photo-19599328.jpeg?auto=compress&cs=tinysrgb&w=600',

  // Gallery — large spans 1200 × 800 px, small 600 × 400 px
  g1: 'https://images.pexels.com/photos/15193577/pexels-photo-15193577.jpeg?auto=compress&cs=tinysrgb&w=1200',
  g2: 'https://images.pexels.com/photos/774378/pexels-photo-774378.jpeg?auto=compress&cs=tinysrgb&w=600',
  g3: 'https://images.pexels.com/photos/774378/pexels-photo-774378.jpeg?auto=compress&cs=tinysrgb&w=600',
  g4: 'https://images.pexels.com/photos/19599328/pexels-photo-19599328.jpeg?auto=compress&cs=tinysrgb&w=600',
  g5: 'https://images.pexels.com/photos/10676874/pexels-photo-10676874.jpeg?auto=compress&cs=tinysrgb&w=600',
  g6: 'https://images.pexels.com/photos/10676874/pexels-photo-10676874.jpeg?auto=compress&cs=tinysrgb&w=600',
  g7: 'https://images.pexels.com/photos/14834183/pexels-photo-14834183.jpeg?auto=compress&cs=tinysrgb&w=1200',
  g8: 'https://images.pexels.com/photos/19599328/pexels-photo-19599328.jpeg?auto=compress&cs=tinysrgb&w=600',
} as const;

// ─── Scroll-reveal hook ──────────────────────────────────────────────────────
function useReveal(ref: React.RefObject<HTMLElement>, selector = '.reveal') {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.querySelectorAll(selector).forEach((child, idx) => {
              setTimeout(() => child.classList.add('active'), idx * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, selector]);
}

// ═══════════════════════════════════════════════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════════════════════════════════════════════
function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#products', label: 'Products' },
    { href: '#why-us', label: 'Why Us' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#locations', label: 'Locations' },
    { href: '#contact', label: 'Contact' },
  ];

  const navBg = scrolled
    ? { backgroundColor: COLOR.primary, boxShadow: '0 4px 24px rgba(8,20,35,0.4)' }
    : { backgroundColor: 'transparent' };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500" style={navBg}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center font-poppins font-bold text-xl transition-transform duration-300 group-hover:scale-110"
              style={{ background: `linear-gradient(135deg, ${COLOR.gold}, ${COLOR.copper})`, color: COLOR.primary }}
            >
              P
            </div>
            <span className="font-poppins font-bold text-lg text-white leading-tight">
              Patanga<br />
              <span className="text-sm font-medium" style={{ color: COLOR.gold }}>Enterprises</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 rounded-lg font-inter text-sm font-medium text-white/90 hover:text-white transition-all duration-300"
                style={{ ':hover': { backgroundColor: 'rgba(255,255,255,0.1)' } } as React.CSSProperties}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:02312542116"
              className="ml-4 flex items-center gap-2 px-6 py-3 rounded-lg font-poppins font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
              style={{ backgroundColor: COLOR.gold, color: COLOR.primary }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = COLOR.copper; e.currentTarget.style.color = COLOR.white; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = COLOR.gold; e.currentTarget.style.color = COLOR.primary; }}
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-white"
            style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden pb-6 mobile-menu-enter flex flex-col gap-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 rounded-lg font-inter font-medium text-white/90 hover:text-white transition-colors"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:02312542116"
              className="mt-2 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-poppins font-semibold"
              style={{ backgroundColor: COLOR.gold, color: COLOR.primary }}
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// HERO
// ═══════════════════════════════════════════════════════════════════════════════
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: COLOR.primaryDark }}
    >
      {/* Full-bleed background image with strong dark overlay */}
      <div className="absolute inset-0">
        <img
          src={IMG.heroBg}
          alt="Kitchen utensils background"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Multi-layer overlay to guarantee dark background */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(8,20,35,0.95) 0%, rgba(15,39,71,0.90) 60%, rgba(8,20,35,0.85) 100%)' }}
        />
      </div>

      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
           style={{ backgroundColor: 'rgba(200,155,60,0.12)' }} />
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full blur-3xl pointer-events-none floating-element"
           style={{ backgroundColor: 'rgba(184,115,51,0.10)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-inter mb-6"
              style={{ backgroundColor: 'rgba(200,155,60,0.15)', border: '1px solid rgba(200,155,60,0.3)', color: COLOR.gold }}
            >
              <Sparkles className="w-4 h-4" />
              Trusted Wholesale Partner Since Years
            </div>

            {/* Headline */}
            <h1 className="font-poppins font-bold leading-tight mb-6 text-4xl sm:text-5xl lg:text-6xl">
              <span className="block text-white">Kolhapur's Trusted</span>
              <span className="block" style={{ color: COLOR.gold }}>Wholesale Supplier</span>
            </h1>

            {/* Subtext */}
            <p className="font-inter text-lg mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
               style={{ color: 'rgba(255,255,255,0.80)' }}>
              Premium quality Copper, Brass, Stainless Steel &amp; Aluminum utensils at unbeatable wholesale prices.
              Your trusted partner for bulk orders across Maharashtra.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="tel:02312542116"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-poppins font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ backgroundColor: COLOR.gold, color: COLOR.primary }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = COLOR.copper; e.currentTarget.style.color = COLOR.white; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = COLOR.gold; e.currentTarget.style.color = COLOR.primary; }}
              >
                <Phone className="w-5 h-5" /> Call Now
              </a>
              <a
                href="#products"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-poppins font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
                style={{ border: `2px solid ${COLOR.white}`, color: COLOR.white, backgroundColor: 'transparent' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = COLOR.white; e.currentTarget.style.color = COLOR.primary; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = COLOR.white; }}
              >
                <Package className="w-5 h-5" /> View Products
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#locations"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-poppins font-semibold transition-all duration-300 hover:-translate-y-1"
                style={{ border: `2px solid rgba(255,255,255,0.4)`, color: 'rgba(255,255,255,0.85)', backgroundColor: 'transparent' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = COLOR.gold; e.currentTarget.style.color = COLOR.gold; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; e.currentTarget.style.color = 'rgba(255,255,255,0.85)'; }}
              >
                <MapPin className="w-5 h-5" /> Get Directions
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-12 pt-8"
                 style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}>
              {[
                { value: '500+', label: 'Happy Clients' },
                { value: '1000+', label: 'Products' },
                { value: '10+', label: 'Years Trust' },
              ].map((s) => (
                <div key={s.label} className="text-center lg:text-left">
                  <div className="font-poppins font-bold text-3xl sm:text-4xl" style={{ color: COLOR.gold }}>
                    {s.value}
                  </div>
                  <div className="font-inter text-sm mt-1" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: product preview cards */}
          <div className="hidden lg:block">
            <div
              className="rounded-3xl p-6"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.10)' }}
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Copper Pot', img: IMG.copper },
                  { label: 'Brass Vessel', img: IMG.brass },
                  { label: 'Steel Utensils', img: IMG.steel },
                  { label: 'Pooja Items', img: IMG.pooja },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl overflow-hidden group cursor-pointer transition-transform duration-300 hover:scale-105"
                    style={{ border: '1px solid rgba(255,255,255,0.12)' }}
                  >
                    <div className="aspect-[4/3] relative">
                      <img
                        src={item.img}
                        alt={item.label}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 transition-opacity duration-300"
                           style={{ background: 'linear-gradient(to top, rgba(8,20,35,0.85) 0%, transparent 60%)' }} />
                      <p className="absolute bottom-2 left-3 font-inter font-semibold text-sm text-white">{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-inter text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>Scroll</span>
        <ChevronDown className="w-5 h-5" style={{ color: 'rgba(255,255,255,0.55)' }} />
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ABOUT
// ═══════════════════════════════════════════════════════════════════════════════
function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section id="about" ref={ref} className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="reveal">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-inter font-medium mb-6"
                 style={{ backgroundColor: `${COLOR.gold}18`, color: COLOR.gold, border: `1px solid ${COLOR.gold}30` }}>
              <Star className="w-4 h-4" /> About Our Business
            </div>

            <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl mb-6 leading-tight"
                style={{ color: COLOR.primary }}>
              Your Trusted Wholesale Partner in{' '}
              <span style={{ color: COLOR.copper }}>Kolhapur</span>
            </h2>

            <p className="font-inter text-gray-600 text-lg mb-5 leading-relaxed">
              Patanga Enterprises has been serving Kolhapur and surrounding regions as a premier wholesale dealer for quality household articles. We specialize in copper, brass, stainless steel, and aluminum utensils at competitive wholesale prices.
            </p>
            <p className="font-inter text-gray-600 mb-8 leading-relaxed">
              With two convenient locations and an extensive distribution network, we cater to retail shops, pooja stores, kitchenware dealers, and bulk buyers across Maharashtra. Our commitment to quality has made us the preferred wholesale partner.
            </p>

            {[
              'Best wholesale rates for bulk orders',
              'Large inventory with diverse product range',
              'Quality assured from trusted manufacturers',
              'Fast delivery across Kolhapur region',
            ].map((point) => (
              <div key={point} className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: COLOR.gold }} />
                <span className="font-inter text-gray-700">{point}</span>
              </div>
            ))}

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-poppins font-semibold mt-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
              style={{ backgroundColor: COLOR.primary, color: COLOR.white }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = COLOR.gold; e.currentTarget.style.color = COLOR.primary; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = COLOR.primary; e.currentTarget.style.color = COLOR.white; }}
            >
              Contact Us Today
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Image + stat overlay */}
          <div className="reveal relative">
            {/* Decorative corners */}
            <div className="absolute -top-4 -right-4 w-32 h-32 rounded-2xl -z-10" style={{ backgroundColor: `${COLOR.gold}25` }} />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-2xl -z-10" style={{ backgroundColor: `${COLOR.copper}25` }} />

            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={IMG.about}
                alt="Patanga Enterprises showroom"
                className="w-full aspect-[3/4] object-cover"
                loading="lazy"
              />
            </div>

            {/* Floating stat card */}
            <div
              className="absolute -bottom-6 -left-6 rounded-2xl p-6 shadow-2xl"
              style={{ background: `linear-gradient(135deg, ${COLOR.primary}, ${COLOR.primaryDark})`, border: '1px solid rgba(200,155,60,0.2)' }}
            >
              <div className="grid grid-cols-2 gap-4 min-w-[220px]">
                {[
                  { value: '10+', label: 'Years', icon: Clock },
                  { value: '1000+', label: 'Products', icon: Package },
                  { value: '500+', label: 'Clients', icon: Award },
                  { value: '50+', label: 'Daily Orders', icon: TrendingUp },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <s.icon className="w-5 h-5 mx-auto mb-1" style={{ color: COLOR.gold }} />
                    <div className="font-poppins font-bold text-xl text-white">{s.value}</div>
                    <div className="font-inter text-xs" style={{ color: 'rgba(255,255,255,0.65)' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PRODUCTS
// ═══════════════════════════════════════════════════════════════════════════════
function ProductsSection() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  const products = [
    {
      title: 'Copper Articles',
      description: 'Premium copper utensils, pots, and traditional articles. Health-enriching and beautifully crafted for everyday use.',
      img: IMG.copper,
      tag: 'Best Seller',
    },
    {
      title: 'Brass Articles',
      description: 'Authentic brass vessels, pooja items, and decorative articles with traditional craftsmanship and lasting quality.',
      img: IMG.brass,
      tag: 'Popular',
    },
    {
      title: 'Stainless Steel Utensils',
      description: 'High-grade stainless steel kitchen utensils, cookware, and storage containers for modern kitchens.',
      img: IMG.steel,
      tag: 'Premium',
    },
    {
      title: 'Aluminum Utensils',
      description: 'Lightweight and durable aluminum cookware, pressure cookers, and kitchen essentials for commercial use.',
      img: IMG.aluminum,
      tag: 'Value',
    },
    {
      title: 'Pooja Articles',
      description: 'Complete pooja essentials — diyas, thalis, bells, incense holders, and religious items in bulk.',
      img: IMG.pooja,
      tag: 'Traditional',
    },
    {
      title: 'Home & Kitchen Articles',
      description: 'Essential household items, kitchen accessories, and daily use products at unbeatable wholesale prices.',
      img: IMG.home,
      tag: 'New Arrivals',
    },
  ];

  return (
    <section id="products" ref={ref} className="py-20 lg:py-32" style={{ backgroundColor: COLOR.light }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-inter font-medium mb-6"
               style={{ backgroundColor: `${COLOR.gold}18`, color: COLOR.gold, border: `1px solid ${COLOR.gold}30` }}>
            <ShoppingBag className="w-4 h-4" /> Our Product Range
          </div>
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl mb-4" style={{ color: COLOR.primary }}>
            Wholesale Product <span style={{ color: COLOR.copper }}>Categories</span>
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto">
            Explore our extensive range at unbeatable wholesale prices — ideal for retailers, wholesalers, and bulk buyers.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p, idx) => (
            <div
              key={p.title}
              className="reveal group rounded-2xl overflow-hidden shadow-md transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 bg-white"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                     style={{ background: 'linear-gradient(to top, rgba(8,20,35,0.75) 0%, transparent 60%)' }} />
                {/* Badge */}
                <span
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-poppins font-semibold"
                  style={{ backgroundColor: COLOR.gold, color: COLOR.primary }}
                >
                  {p.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-poppins font-bold text-xl mb-2 transition-colors duration-300"
                    style={{ color: COLOR.primary }}>
                  {p.title}
                </h3>
                <p className="font-inter text-sm text-gray-500 leading-relaxed mb-4">{p.description}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 font-inter font-semibold text-sm transition-colors duration-300"
                  style={{ color: COLOR.gold }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = COLOR.copper)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = COLOR.gold)}
                >
                  Get Wholesale Quote <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14 reveal">
          <a
            href="tel:02312542116"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-xl font-poppins font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
            style={{ backgroundColor: COLOR.primary, color: COLOR.white }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = COLOR.gold; e.currentTarget.style.color = COLOR.primary; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = COLOR.primary; e.currentTarget.style.color = COLOR.white; }}
          >
            <Phone className="w-5 h-5" />
            Call for Wholesale Pricing
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// WHY US
// ═══════════════════════════════════════════════════════════════════════════════
function WhyUsSection() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  const features = [
    { title: 'Wholesale Rates', desc: 'Best wholesale prices in Kolhapur with transparent pricing for all bulk orders.', icon: TrendingUp },
    { title: 'Bulk Orders', desc: 'Specialized in handling large-scale orders with efficient logistics and timely dispatch.', icon: Package },
    { title: 'Large Inventory', desc: 'Extensive stock of diverse products ready for immediate dispatch — no waiting.', icon: Truck },
    { title: 'Trusted Supplier', desc: 'Years of trust from retailers and businesses across Maharashtra and beyond.', icon: Award },
    { title: 'Quality Products', desc: 'Only premium quality products sourced from certified and verified manufacturers.', icon: Shield },
    { title: 'Competitive Pricing', desc: 'We match the best market prices to ensure you always get the most value.', icon: Star },
  ];

  return (
    <section
      id="why-us"
      ref={ref}
      className="py-20 lg:py-32 relative overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${COLOR.primary} 0%, ${COLOR.primaryDark} 100%)` }}
    >
      {/* Pattern overlay */}
      <div className="absolute inset-0 pattern-overlay opacity-40" />
      {/* Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
           style={{ backgroundColor: 'rgba(200,155,60,0.08)' }} />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
           style={{ backgroundColor: 'rgba(184,115,51,0.08)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-inter mb-6"
               style={{ backgroundColor: 'rgba(200,155,60,0.15)', border: '1px solid rgba(200,155,60,0.3)', color: COLOR.gold }}>
            <Star className="w-4 h-4" /> Why Choose Us
          </div>
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
            Why Businesses <span style={{ color: COLOR.gold }}>Trust Us</span>
          </h2>
          <p className="font-inter text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.70)' }}>
            Partner with Kolhapur's most reliable wholesale supplier for quality products and exceptional service.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((f, idx) => (
            <div
              key={f.title}
              className="reveal group p-8 rounded-2xl transition-all duration-500 hover:-translate-y-2"
              style={{
                transitionDelay: `${idx * 80}ms`,
                backgroundColor: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.10)',
                backdropFilter: 'blur(8px)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.13)'; e.currentTarget.style.borderColor = `${COLOR.gold}50`; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)'; }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundColor: COLOR.gold }}
              >
                <f.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-poppins font-bold text-xl text-white mb-3">{f.title}</h3>
              <p className="font-inter text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.70)' }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Counter strip */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 p-8 rounded-3xl reveal"
          style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(200,155,60,0.2)' }}
        >
          {[
            { value: '500+', label: 'Happy Clients' },
            { value: '1000+', label: 'Products' },
            { value: '10+', label: 'Years Experience' },
            { value: '2', label: 'Store Locations' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-poppins font-bold text-4xl sm:text-5xl mb-2" style={{ color: COLOR.gold }}>{s.value}</div>
              <div className="font-inter text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// GALLERY
// ═══════════════════════════════════════════════════════════════════════════════
function GallerySection() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  const items = [
    { img: IMG.g1, title: 'Copper Collection', cat: 'Copper', span: 'md:col-span-2 md:row-span-2' },
    { img: IMG.g2, title: 'Brass Pooja Items', cat: 'Brass', span: '' },
    { img: IMG.g3, title: 'Steel Utensils', cat: 'Steel', span: '' },
    { img: IMG.g4, title: 'Kitchen Essentials', cat: 'Home', span: 'md:row-span-2' },
    { img: IMG.g5, title: 'Aluminum Cookware', cat: 'Aluminum', span: '' },
    { img: IMG.g6, title: 'Traditional Brass', cat: 'Brass', span: '' },
    { img: IMG.g7, title: 'Pooja Articles', cat: 'Pooja', span: 'md:col-span-2' },
    { img: IMG.g8, title: 'Home Products', cat: 'Home', span: '' },
  ];

  return (
    <section id="gallery" ref={ref} className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-inter font-medium mb-6"
               style={{ backgroundColor: `${COLOR.gold}18`, color: COLOR.gold, border: `1px solid ${COLOR.gold}30` }}>
            <Package className="w-4 h-4" /> Product Gallery
          </div>
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl mb-4" style={{ color: COLOR.primary }}>
            Our <span style={{ color: COLOR.copper }}>Product Gallery</span>
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto">
            A glimpse into our extensive product range. Visit our stores for the complete collection.
          </p>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-4">
          {items.map((item, idx) => (
            <div
              key={item.title}
              className={`reveal group relative overflow-hidden rounded-2xl cursor-pointer ${item.span}`}
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              {/* Always-visible subtle gradient at bottom */}
              <div className="absolute inset-0 transition-opacity duration-500"
                   style={{ background: 'linear-gradient(to top, rgba(8,20,35,0.70) 0%, transparent 55%)', opacity: 0.6 }} />
              {/* Hover info */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs font-inter font-semibold uppercase tracking-wider mb-1" style={{ color: COLOR.gold }}>
                  {item.cat}
                </span>
                <h4 className="font-poppins font-bold text-white text-base sm:text-lg">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center font-inter text-sm text-gray-400 mt-6">
          * Sample images shown for reference. Actual product photos will be updated soon.
        </p>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// LOCATIONS
// ═══════════════════════════════════════════════════════════════════════════════
function LocationsSection() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  const branches = [
    {
      name: 'Main Branch — Jamuna Building',
      address: '511 C, Jamuna Building, Azad Galli',
      city: 'Kolhapur',
      pincode: '416002',
      phone: '0231-2542116',
      mapSrc:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15307.034!2d74.2233!3d16.705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1002f64ac2ebb%3A0xc5b68d09cd4e86d7!2sKolhapur%2C%20Maharashtra%20416002!5e0!3m2!1sen!2sin!4v1686000000000!5m2!1sen!2sin',
      mapUrl: 'https://maps.google.com/?q=Azad+Galli,Kolhapur,416002',
    },
    {
      name: 'Gandhinagar Branch',
      address: 'Opp. New Sadanand Transport, Ingavale Complex, Shantinagar',
      city: 'Gandhinagar, Kolhapur',
      pincode: '416119',
      phone: '0231-2542116',
      mapSrc:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15313.0!2d74.26!3d16.715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1001!2zS29saGFwdXI!5e0!3m2!1sen!2sin!4v1686000000001!5m2!1sen!2sin',
      mapUrl: 'https://maps.google.com/?q=Shantinagar+Gandhinagar+Kolhapur+416119',
    },
  ];

  return (
    <section id="locations" ref={ref} className="py-20 lg:py-32" style={{ backgroundColor: COLOR.light }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-inter font-medium mb-6"
               style={{ backgroundColor: `${COLOR.gold}18`, color: COLOR.gold, border: `1px solid ${COLOR.gold}30` }}>
            <MapPin className="w-4 h-4" /> Our Locations
          </div>
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl mb-4" style={{ color: COLOR.primary }}>
            Visit Our <span style={{ color: COLOR.copper }}>Stores</span>
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto">
            Two convenient locations in Kolhapur to serve you better.
          </p>
        </div>

        {/* Branch cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {branches.map((b, idx) => (
            <div
              key={b.name}
              className="reveal bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
              style={{ transitionDelay: `${idx * 200}ms` }}
            >
              <div className="w-full h-64 md:h-72">
                <iframe
                  src={b.mapSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map - ${b.name}`}
                />
              </div>
              <div className="p-6">
                <h3 className="font-poppins font-bold text-xl mb-4" style={{ color: COLOR.primary }}>{b.name}</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: COLOR.gold }} />
                    <div>
                      <p className="font-inter text-gray-700">{b.address}</p>
                      <p className="font-inter text-gray-700">{b.city} – {b.pincode}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 flex-shrink-0" style={{ color: COLOR.gold }} />
                    <a href={`tel:${b.phone.replace(/\D/g, '')}`}
                       className="font-inter transition-colors"
                       style={{ color: COLOR.primary }}
                       onMouseEnter={(e) => (e.currentTarget.style.color = COLOR.gold)}
                       onMouseLeave={(e) => (e.currentTarget.style.color = COLOR.primary)}>
                      {b.phone}
                    </a>
                  </div>
                </div>
                <div className="flex gap-3">
                  <a
                    href={`tel:${b.phone.replace(/\D/g, '')}`}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-poppins font-semibold text-sm transition-all duration-300"
                    style={{ backgroundColor: COLOR.gold, color: COLOR.primary }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = COLOR.copper; e.currentTarget.style.color = COLOR.white; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = COLOR.gold; e.currentTarget.style.color = COLOR.primary; }}
                  >
                    <Phone className="w-4 h-4" /> Call Now
                  </a>
                  <a
                    href={b.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-poppins font-semibold text-sm transition-all duration-300"
                    style={{ backgroundColor: COLOR.primary, color: COLOR.white }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#1a3a6b'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = COLOR.primary; }}
                  >
                    <MapPin className="w-4 h-4" /> Directions
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Business hours */}
        <div className="mt-10 bg-white rounded-2xl shadow-md p-8 text-center reveal">
          <Clock className="w-8 h-8 mx-auto mb-3" style={{ color: COLOR.gold }} />
          <h3 className="font-poppins font-bold text-xl mb-3" style={{ color: COLOR.primary }}>Business Hours</h3>
          <p className="font-inter text-gray-600">
            Monday – Saturday:&nbsp;
            <span className="font-semibold" style={{ color: COLOR.primary }}>9:00 AM – 7:00 PM</span>
          </p>
          <p className="font-inter text-gray-400 mt-1">Sunday: Closed</p>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CONTACT
// ═══════════════════════════════════════════════════════════════════════════════
function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitting(false);
    setSubmitted(true);
    setForm({ name: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" ref={ref} className="py-20 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-inter font-medium mb-6"
               style={{ backgroundColor: `${COLOR.gold}18`, color: COLOR.gold, border: `1px solid ${COLOR.gold}30` }}>
            <Mail className="w-4 h-4" /> Get In Touch
          </div>
          <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl mb-4" style={{ color: COLOR.primary }}>
            Contact <span style={{ color: COLOR.copper }}>Us</span>
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto">
            Ready to place a bulk order? Have questions? Reach out — we respond quickly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left info panel */}
          <div
            className="reveal rounded-3xl p-8 lg:p-12"
            style={{ background: `linear-gradient(135deg, ${COLOR.primary}, ${COLOR.primaryDark})` }}
          >
            <h3 className="font-poppins font-bold text-2xl text-white mb-8">Get in Touch</h3>

            {/* Call */}
            <a
              href="tel:02312542116"
              className="flex items-center p-5 rounded-2xl mb-4 transition-all duration-300 group"
              style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)')}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mr-4 flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                   style={{ backgroundColor: COLOR.gold }}>
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-inter text-sm mb-0.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Call Us</p>
                <p className="font-poppins font-bold text-lg text-white">0231-2542116</p>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/912312542116?text=Hello%20Patanga%20Enterprises%2C%20I%20would%20like%20to%20inquire%20about%20wholesale%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center p-5 rounded-2xl mb-4 transition-all duration-300 group"
              style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(37,211,102,0.15)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)')}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mr-4 flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                   style={{ backgroundColor: '#25D366' }}>
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-inter text-sm mb-0.5" style={{ color: 'rgba(255,255,255,0.6)' }}>WhatsApp</p>
                <p className="font-poppins font-bold text-white">Message on WhatsApp</p>
              </div>
            </a>

            {/* Address */}
            <div className="flex items-start p-5 rounded-2xl mb-6"
                 style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mr-4 flex-shrink-0"
                   style={{ backgroundColor: COLOR.copper }}>
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-inter text-sm mb-0.5" style={{ color: 'rgba(255,255,255,0.6)' }}>Visit Us</p>
                <p className="font-inter text-white">511 C, Jamuna Building, Azad Galli</p>
                <p className="font-inter text-white">Kolhapur – 416002</p>
              </div>
            </div>

            {/* Hours */}
            <div className="pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.10)' }}>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5" style={{ color: COLOR.gold }} />
                <span className="font-poppins font-semibold text-white">Business Hours</span>
              </div>
              <p className="font-inter" style={{ color: 'rgba(255,255,255,0.70)' }}>Mon – Sat: 9:00 AM – 7:00 PM</p>
            </div>
          </div>

          {/* Right form */}
          <div
            className="reveal rounded-3xl p-8"
            style={{ backgroundColor: COLOR.light, border: '1px solid rgba(15,39,71,0.06)' }}
          >
            <h3 className="font-poppins font-bold text-2xl mb-8" style={{ color: COLOR.primary }}>Send a Message</h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center h-64 rounded-2xl"
                   style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0' }}>
                <CheckCircle className="w-16 h-16 mb-4" style={{ color: '#16a34a' }} />
                <h4 className="font-poppins font-bold text-xl mb-2" style={{ color: '#166534' }}>Message Sent!</h4>
                <p className="font-inter text-sm" style={{ color: '#15803d' }}>We will get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { label: 'Your Name', key: 'name', type: 'text', placeholder: 'Enter your name' },
                  { label: 'Phone Number', key: 'phone', type: 'tel', placeholder: 'Enter your phone number' },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block font-inter font-medium text-sm mb-2" style={{ color: COLOR.primary }}>
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      required
                      value={form[field.key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      placeholder={field.placeholder}
                      className="w-full px-4 py-3 rounded-xl font-inter text-sm outline-none transition-all duration-300 bg-white"
                      style={{ border: '1.5px solid rgba(15,39,71,0.15)', color: COLOR.primary }}
                      onFocus={(e) => (e.currentTarget.style.borderColor = COLOR.gold)}
                      onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(15,39,71,0.15)')}
                    />
                  </div>
                ))}

                <div>
                  <label className="block font-inter font-medium text-sm mb-2" style={{ color: COLOR.primary }}>
                    Message / Requirements
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your wholesale requirements…"
                    className="w-full px-4 py-3 rounded-xl font-inter text-sm outline-none transition-all duration-300 resize-none bg-white"
                    style={{ border: '1.5px solid rgba(15,39,71,0.15)', color: COLOR.primary }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = COLOR.gold)}
                    onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(15,39,71,0.15)')}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-poppins font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ backgroundColor: COLOR.primary, color: COLOR.white }}
                  onMouseEnter={(e) => { if (!submitting) e.currentTarget.style.backgroundColor = COLOR.gold; if (!submitting) e.currentTarget.style.color = COLOR.primary; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = COLOR.primary; e.currentTarget.style.color = COLOR.white; }}
                >
                  {submitting ? (
                    <>
                      <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// FOOTER
// ═══════════════════════════════════════════════════════════════════════════════
function Footer() {
  const products = [
    'Copper Articles', 'Brass Articles', 'Stainless Steel Utensils',
    'Aluminum Utensils', 'Pooja Articles', 'Home Articles',
  ];

  return (
    <footer style={{ background: `linear-gradient(180deg, ${COLOR.primaryDark} 0%, ${COLOR.primary} 100%)` }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center font-poppins font-bold text-xl"
                style={{ background: `linear-gradient(135deg, ${COLOR.gold}, ${COLOR.copper})`, color: COLOR.primary }}
              >
                P
              </div>
              <span className="font-poppins font-bold text-lg text-white">Patanga Enterprises</span>
            </div>
            <p className="font-inter text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.60)' }}>
              Kolhapur's trusted wholesale supplier for quality copper, brass, stainless steel, and household articles.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {[{ icon: Facebook, href: '#' }, { icon: Instagram, href: '#' }, { icon: Twitter, href: '#' }].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
                  style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.70)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = COLOR.gold; e.currentTarget.style.color = COLOR.white; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.70)'; }}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-poppins font-bold text-white mb-5">Products</h4>
            <ul className="space-y-2">
              {products.map((p) => (
                <li key={p}>
                  <a href="#products"
                     className="font-inter text-sm transition-colors duration-200"
                     style={{ color: 'rgba(255,255,255,0.60)' }}
                     onMouseEnter={(e) => (e.currentTarget.style.color = COLOR.gold)}
                     onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.60)')}>
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-bold text-white mb-5">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Products', href: '#products' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Locations', href: '#locations' },
                { label: 'Contact', href: '#contact' },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href}
                     className="font-inter text-sm transition-colors duration-200"
                     style={{ color: 'rgba(255,255,255,0.60)' }}
                     onMouseEnter={(e) => (e.currentTarget.style.color = COLOR.gold)}
                     onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.60)')}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-poppins font-bold text-white mb-5">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: COLOR.gold }} />
                <p className="font-inter text-sm" style={{ color: 'rgba(255,255,255,0.60)' }}>
                  511 C, Jamuna Building, Azad Galli, Kolhapur – 416002
                </p>
              </div>
              <a
                href="tel:02312542116"
                className="flex items-center gap-3 transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.60)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = COLOR.gold)}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.60)')}
              >
                <Phone className="w-5 h-5" style={{ color: COLOR.gold }} />
                <span className="font-inter text-sm">0231-2542116</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-2"
             style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <p className="font-inter text-sm" style={{ color: 'rgba(255,255,255,0.40)' }}>
            &copy; {new Date().getFullYear()} Patanga Enterprises. All rights reserved.
          </p>
          <p className="font-inter text-sm" style={{ color: 'rgba(255,255,255,0.40)' }}>
            Wholesale Dealer | Kolhapur, Maharashtra
          </p>
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// APP ROOT
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: COLOR.light }}>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <WhyUsSection />
        <GallerySection />
        <LocationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
