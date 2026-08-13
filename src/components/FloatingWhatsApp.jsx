import { MessageCircle } from 'lucide-react';
import { config } from '../data/config';
import styles from './FloatingWhatsApp.module.css';

const FloatingWhatsApp = () => {
  const whatsappUrl = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(config.whatsappMessage)}`;

  return (
    <a 
      href={whatsappUrl} 
      target="_blank" 
      rel="noreferrer" 
      className={styles.floatingBtn}
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle size={32} />
    </a>
  );
};

export default FloatingWhatsApp;
