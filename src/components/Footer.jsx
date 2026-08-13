import { MapPin, Phone, Mail } from 'lucide-react';

// Inline Instagram SVG (lucide-react does not export Instagram)
const InstagramIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
import { config } from '../data/config';
import styles from './Footer.module.css';
import logo from '../assets/logossautodefinicao.png';

const Footer = () => {
  const whatsappUrl = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(config.whatsappMessage)}`;

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <img src={logo} alt={config.companyName} className={styles.logo} />
          <p className={styles.tagline}>{config.tagline}</p>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className={styles.ctaBtn}>
            Fale Conosco
          </a>
        </div>

        <div className={styles.footerLinks}>
          <h4 className={styles.footerTitle}>Menu</h4>
          <a href="#inicio">Início</a>
          <a href="#quem-somos">Quem Somos</a>
          <a href="#servicos">Serviços</a>
          <a href="#obras">Obras Realizadas</a>
          <a href="#contato">Contato</a>
        </div>

        <div className={styles.footerLinks}>
          <h4 className={styles.footerTitle}>Serviços</h4>
          <a href="#servicos">Casas e Sobrados</a>
          <a href="#servicos">Reformas e Ampliações</a>
          <a href="#servicos">Decks e Pergolados</a>
          <a href="#servicos">Coberturas e Telhados</a>
        </div>

        <div className={styles.footerContact}>
          <h4 className={styles.footerTitle}>Contato</h4>
          <div className={styles.contactItem}>
            <Phone size={18} className="gold-text" />
            <span>{config.contact.phone}</span>
          </div>
          <div className={styles.contactItem}>
            <Mail size={18} className="gold-text" />
            <span>{config.contact.email}</span>
          </div>
          <div className={styles.contactItem}>
            <MapPin size={18} className="gold-text" />
            <span>{config.contact.address}</span>
          </div>
          <div className={styles.socialLinks}>
            <a href={config.contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <InstagramIcon size={24} />
            </a>
          </div>
        </div>
      </div>
      
      <div className={styles.footerBottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} {config.companyName}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
