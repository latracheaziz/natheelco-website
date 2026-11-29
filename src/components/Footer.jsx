import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import TiltCard from './fx/TiltCard';
import Magnetic from './fx/Magnetic';
import { useLanguage } from '../context/LanguageContext';

const ease = [0.16, 1, 0.3, 1];

const colVariants = {
  hidden: { opacity: 0, y: 40, rotateX: -25 },
  visible: (i) => ({ opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.9, delay: i * 0.1, ease } }),
};

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const ref = useRef(null);
  const { isEn, dir } = useLanguage();

  const navItems = isEn
    ? [
        { name: 'Home', link: '/' },
        { name: 'About Natheel', link: '/about' },
        { name: 'How We Work', link: '/how-we-work' },
        { name: 'Our Roots', link: '/roots' },
        { name: 'Contact Us', link: '/contact' },
      ]
    : [
        { name: 'الرئيسية', link: '/' },
        { name: 'عن نثيل', link: '/عن-نثيل' },
        { name: 'كيف نعمل', link: '/كيف-نعمل' },
        { name: 'جذورنا', link: '/جذورنا' },
        { name: 'تواصل معنا', link: '/اتصل-بنا' },
      ];

  return (
    <footer ref={ref} className="bg-primary text-white relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary to-accent/20 pointer-events-none" />
      <div className="aurora opacity-30" />
      <div className="grain" />

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container-premium section-padding pt-24 pb-16">

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20" dir={dir} style={{ perspective: 1200 }}>

            {/* Col 1: About */}
            <motion.div className="lg:col-span-1" variants={colVariants} custom={0} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="mb-6 relative inline-block">
                {/* Soft light halo so the dark parts of the logo read on navy */}
                <div className="absolute -inset-x-6 -inset-y-3 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(180,215,255,0.35),transparent_70%)] blur-md pointer-events-none" />
                <img
                  src="/logo.png"
                  alt="نثيل Natheel"
                  className="relative h-12 w-auto object-contain"
                  style={{ filter: 'drop-shadow(0 0 0.5px rgba(255,255,255,0.95)) drop-shadow(0 0 0.5px rgba(255,255,255,0.95)) drop-shadow(0 0 6px rgba(255,255,255,0.45))' }}
                />
              </div>
              <p className="text-white/90 text-base leading-relaxed max-w-xs font-medium">
                {isEn
                  ? 'Natheel transforms promising ideas into structured, scalable ventures, leveraging over 30 years of experience and collaborating with partners who bring complementary expertise.'
                  : 'تعمل نثيل على تطوير الأفكار الواعدة وتحويلها إلى مشاريع منظمة وقابلة للتوسع، مستندةً إلى خبرات تمتد لأكثر من 30 عامًا.'}
              </p>
            </motion.div>

            {/* Col 2: Navigation */}
            <motion.div variants={colVariants} custom={1} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h3 className="text-xs font-latin font-bold tracking-[0.2em] uppercase text-white/70 mb-6">
                {isEn ? 'Navigation' : 'التنقل'}
              </h3>
              <ul className="space-y-3.5">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.link}
                      className="group inline-flex items-center gap-2 text-white/90 hover:text-white text-base font-medium transition-colors duration-300"
                    >
                      <span className="w-0 group-hover:w-4 h-px bg-accent-light transition-all duration-500" />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Col 3: Contact */}
            <motion.div variants={colVariants} custom={2} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h3 className="text-xs font-latin font-bold tracking-[0.2em] uppercase text-white/70 mb-6">
                {isEn ? 'Contact' : 'التواصل'}
              </h3>
              <div className="space-y-5">
                <div>
                  <p className="text-white/80 text-sm mb-1">{isEn ? 'Location' : 'الموقع'}</p>
                  <p className="text-white text-base font-medium">
                    {isEn ? "Hail, Kingdom of Saudi Arabia" : 'حائل، المملكة العربية السعودية'}
                  </p>
                </div>
                <div>
                  <p className="text-white/80 text-sm mb-1">{isEn ? 'Email' : 'البريد الإلكتروني'}</p>
                  <a href="mailto:info@natheelco.com" className="text-white text-base font-latin font-medium hover:text-accent-light transition-colors" dir="ltr">
                    info@natheelco.com
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Col 4: QR Code */}
            <motion.div className="flex flex-col items-start" variants={colVariants} custom={3} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h3 className="text-xs font-latin font-bold tracking-[0.2em] uppercase text-white/70 mb-6">
                {isEn ? 'Follow Us' : 'تابعنا'}
              </h3>
              <TiltCard max={14} className="w-44 glass-panel rounded-2xl">
                <div className="p-3" style={{ transform: 'translateZ(30px)' }}>
                  <img src="/qr.jpg" alt="QR Code - Natheel" className="w-full h-auto rounded-lg" />
                </div>
              </TiltCard>
            </motion.div>

          </div>

          {/* Divider */}
          <motion.div
            className="h-px bg-gradient-to-l from-transparent via-white/30 to-transparent mb-8 origin-center"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease }}
          />

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4" dir={dir}>
            <div className="flex items-center gap-2.5">
              <p className="text-white/70 text-sm font-medium">
                © {currentYear} {isEn ? 'Natheel. All rights reserved.' : 'نثيل. جميع الحقوق محفوظة.'}
              </p>
              <Link
                to="/adminnatheelcoir"
                className="text-white/30 hover:text-accent-glow text-xs transition-colors flex items-center gap-1"
                title={isEn ? 'Admin Portal' : 'لوحة الإدارة والتحكم'}
              >
                <span>•</span>
                <span>{isEn ? 'Admin Portal' : 'بوابة الإدارة'}</span>
              </Link>
            </div>

            <Magnetic strength={0.4}>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors duration-300 text-sm font-medium group px-4 py-2 rounded-full border border-white/20 hover:border-accent-light/50 hover:shadow-[var(--shadow-glow)] cursor-pointer"
                aria-label={isEn ? 'Back to top' : 'العودة للأعلى'}
              >
                <span>{isEn ? 'Back to Top' : 'العودة للأعلى'}</span>
                <svg className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                </svg>
              </button>
            </Magnetic>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
