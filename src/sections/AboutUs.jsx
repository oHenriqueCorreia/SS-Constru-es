import styles from './AboutUs.module.css';
import aboutImage from '../assets/images/about_us.jpg';

const AboutUs = () => {
  return (
    <section id="quem-somos" className={styles.aboutUs}>
      <div className={`container ${styles.aboutContainer}`}>
        <div className={`${styles.imageWrapper} reveal`}>
          <div className={styles.goldAccent}></div>
          <img src={aboutImage} alt="Quem Somos S&S Construções" className={styles.image} />
        </div>
        
        <div className={`${styles.contentWrapper} reveal reveal-delay-2`}>
          <h2 className={styles.title}>
            Experiência que constrói <span className="gold-text">confiança.</span>
          </h2>
          <div className={styles.textContent}>
            <p>
              A S e S Construções é uma empresa especializada em construção, decks e pergolados, atuando no mercado desde 2012. Ao longo desses anos, construímos nossa reputação com base na qualidade dos serviços, compromisso com os prazos e atenção aos detalhes.
            </p>
            <p>
              Nossa missão é transformar projetos em realidade, oferecendo soluções que unem durabilidade, funcionalidade e acabamento de excelência. Trabalhamos com dedicação em cada obra, buscando sempre a satisfação de nossos clientes e a entrega de resultados que superem as expectativas.
            </p>
            <p className={styles.highlight}>
              Na S e S Construções, experiência, confiança e qualidade fazem parte de cada projeto.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
