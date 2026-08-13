import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { config } from '../data/config';
import styles from './Header.module.css';
import logo from '../assets/logossautodefinicao.png';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Quem Somos', href: '#quem-somos' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Equipamentos', href: '#equipamentos' },
    { name: 'Obras Realizadas', href: '#obras' },
    { name: 'Contato', href: '#contato' },
  ];

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const whatsappUrl = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(config.whatsappMessage)}`;

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.headerContainer}`}>
        <a href="#inicio" className={styles.logoContainer}>
          <img src={logo} alt={config.companyName} className={styles.logo} />
        </a>

        <nav className={`${styles.desktopNav}`}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className={styles.navLink}>
              {link.name}
            </a>
          ))}
        </nav>

        <a href={whatsappUrl} target="_blank" rel="noreferrer" className={styles.ctaBtn}>
          Solicitar Orçamento
        </a>

        <button 
          className={styles.mobileMenuBtn} 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileMenuOpen : ''}`}>
        <nav className={styles.mobileNav}>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={styles.mobileNavLink}
              onClick={handleNavClick}
            >
              {link.name}
            </a>
          ))}
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className={styles.mobileCtaBtn}>
            Solicitar Orçamento
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
