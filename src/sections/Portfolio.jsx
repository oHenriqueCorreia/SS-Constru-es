import { useState } from 'react';
import { config } from '../data/config';
import styles from './Portfolio.module.css';
import logoPlaceholder from '../assets/logossautodefinicao.png';
import { CameraOff, MapPin } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('Todos');
  
  const filters = ['Todos', 'Residencial', 'Comercial', 'Institucional', 'Infraestrutura'];
  
  const filteredProjects = activeFilter === 'Todos' 
    ? config.portfolio 
    : config.portfolio.filter(project => project.category === activeFilter);

  return (
    <section id="obras" className={styles.portfolio}>
      <div className="container">
        <h2 className={`section-title reveal`}>Obras que fazem parte da nossa <span className="gold-text">história.</span></h2>
        
        <div className={`${styles.filterContainer} reveal reveal-delay-1`}>
          {filters.map(filter => (
            <button 
              key={filter} 
              className={`${styles.filterBtn} ${activeFilter === filter ? styles.active : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        
        <div className={styles.grid}>
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id} 
              className={`${styles.projectCard} reveal reveal-delay-${(index % 4) + 1}`}
            >
              <div className={styles.imgWrapper}>
                {project.image ? (
                  <img src={project.image} alt={project.title} className={styles.image} />
                ) : (
                  <div className={styles.placeholder}>
                    <img src={logoPlaceholder} alt="Placeholder S&S" className={styles.placeholderLogo} />
                    <CameraOff size={24} className={styles.placeholderIcon} />
                    <span>Em breve</span>
                  </div>
                )}
                <div className={styles.categoryBadge}>{project.category}</div>
              </div>
              <div className={styles.content}>
                <h3 className={styles.title}>{project.title}</h3>
                {project.location && (
                  <p className={styles.location}>
                    <MapPin size={14} className="gold-text" /> {project.location}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
