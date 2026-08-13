import { Home, Hammer, Trees, Square, Tent, Sun, Car, Wrench } from 'lucide-react';
import { config } from '../data/config';
import styles from './Services.module.css';

const getIcon = (id) => {
  const props = { size: 36, className: styles.icon };
  switch(id) {
    case 1: return <Home {...props} />;
    case 2: return <Hammer {...props} />;
    case 3: return <Trees {...props} />;
    case 4: return <Square {...props} />;
    case 5: return <Tent {...props} />;
    case 6: return <Sun {...props} />;
    case 7: return <Car {...props} />;
    case 8: return <Wrench {...props} />;
    default: return <Hammer {...props} />;
  }
};

const Services = () => {
  return (
    <section id="servicos" className={styles.services}>
      <div className="container">
        <h2 className={`section-title reveal`}>Construímos soluções para cada necessidade.</h2>
        <p className={`section-subtitle reveal reveal-delay-1`}>
          Da fundação ao acabamento, oferecemos serviços especializados com alto padrão de qualidade para transformar seu ambiente.
        </p>

        <div className={styles.servicesGrid}>
          {config.services.map((service, index) => (
            <div 
              key={service.id} 
              className={`${styles.serviceCard} reveal reveal-delay-${(index % 4) + 1}`}
            >
              <div className={styles.iconWrapper}>
                {getIcon(service.id)}
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.description}</p>
              <div className={styles.goldLine}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
