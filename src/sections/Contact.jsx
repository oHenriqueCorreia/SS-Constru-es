import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { config } from '../data/config';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: '',
    message: ''
  });

  const whatsappUrl = `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(config.whatsappMessage)}`;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate sending
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setFormData({ name: '', phone: '', email: '', projectType: '', message: '' });
  };

  return (
    <section id="contato" className={styles.contactSection}>
      {/* Pre-footer CTA */}
      <div className={styles.preFooter}>
        <div className="container">
          <div className={`${styles.ctaBox} reveal`}>
            <h2 className={styles.ctaTitle}>Seu projeto começa com uma conversa.</h2>
            <p className={styles.ctaDesc}>
              Conte-nos sobre o seu projeto e descubra como a S&S Construções pode transformar sua ideia em realidade.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className={styles.ctaBtn}>
              Solicitar Orçamento
            </a>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.contactWrapper}>
          <div className={`${styles.contactInfo} reveal`}>
            <h2 className="section-title">Entre em contato</h2>
            <p className="section-subtitle">
              Estamos prontos para entender sua necessidade e oferecer a melhor solução construtiva.
            </p>
            
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <Phone size={24} className={styles.icon} />
                <div>
                  <h4>Telefone / WhatsApp</h4>
                  <p>{config.contact.phone}</p>
                </div>
              </div>
              
              <div className={styles.infoItem}>
                <Mail size={24} className={styles.icon} />
                <div>
                  <h4>E-mail</h4>
                  <p>{config.contact.email}</p>
                </div>
              </div>
              
              <div className={styles.infoItem}>
                <MapPin size={24} className={styles.icon} />
                <div>
                  <h4>Endereço</h4>
                  <p>{config.contact.address}</p>
                </div>
              </div>
              
              <div className={styles.infoItem}>
                <Clock size={24} className={styles.icon} />
                <div>
                  <h4>Atendimento</h4>
                  <p>{config.contact.workingHours}</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className={`${styles.contactFormWrapper} reveal reveal-delay-2`}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label htmlFor="name">Nome completo</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Seu nome"
                />
              </div>
              
              <div className={styles.formRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="phone">Telefone</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    required 
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(00) 00000-0000"
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="email">E-mail</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                  />
                </div>
              </div>
              
              <div className={styles.inputGroup}>
                <label htmlFor="projectType">Tipo de Projeto</label>
                <select 
                  id="projectType" 
                  name="projectType" 
                  required
                  value={formData.projectType}
                  onChange={handleChange}
                >
                  <option value="">Selecione uma opção</option>
                  <option value="Construção Residencial">Construção Residencial</option>
                  <option value="Construção Comercial">Construção Comercial</option>
                  <option value="Reforma">Reforma</option>
                  <option value="Deck ou Pergolado">Deck ou Pergolado</option>
                  <option value="Outros">Outros serviços</option>
                </select>
              </div>
              
              <div className={styles.inputGroup}>
                <label htmlFor="message">Mensagem</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Descreva brevemente o seu projeto..."
                ></textarea>
              </div>
              
              <button type="submit" className={styles.submitBtn}>
                Enviar Solicitação
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
