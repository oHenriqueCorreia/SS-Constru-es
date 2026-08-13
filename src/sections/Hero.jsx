import { config } from '../data/config';
import styles from './Hero.module.css';
import heroBg from '../assets/images/hero_bg.jpg';

const Hero = () => {
  return (
    <section id="inicio" className={styles.hero} style={{ backgroundImage: `url(${heroBg})` }}>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.heroContent}`}>
        <p className={`${styles.subtitle} reveal`}>{config.tagline}</p>
        <h1 className={`${styles.title} reveal reveal-delay-1`}>
          {config.companyName.split(' ').map((word, index) => 
            word.toLowerCase() === 'incorporadora' ? (
              <span key={index} className="gold-text"> {word}</span>
            ) : (
              <span key={index}> {word}</span>
            )
          )}
        </h1>
        <p className={`${styles.description} reveal reveal-delay-2`}>
          {config.description}
        </p>
        
        <div className={`${styles.ctaGroup} reveal reveal-delay-3`}>
          <a href="#contato" className={styles.primaryBtn}>Solicitar Orçamento</a>
          <a href="#obras" className={styles.secondaryBtn}>Conheça Nossas Obras</a>
        </div>
        
        <div className={`${styles.trustBadges} reveal reveal-delay-4`}>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            Desde 2012
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            Construção Residencial, Comercial e Rural
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            Qualidade e Compromisso
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
