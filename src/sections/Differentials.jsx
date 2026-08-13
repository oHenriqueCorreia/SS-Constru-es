import { ShieldCheck, Award, Clock, Target } from 'lucide-react';
import styles from './Differentials.module.css';

const Differentials = () => {
  const diffs = [
    {
      id: 1,
      icon: <Award size={36} />,
      title: 'Experiência',
      desc: 'Atuação consolidada no mercado desde 2012, entregando obras de alto padrão.'
    },
    {
      id: 2,
      icon: <ShieldCheck size={36} />,
      title: 'Qualidade',
      desc: 'Materiais, processos e acabamento de excelência em cada centímetro quadrado.'
    },
    {
      id: 3,
      icon: <Clock size={36} />,
      title: 'Compromisso',
      desc: 'Responsabilidade inegociável com cada etapa e prazo estipulado da sua obra.'
    },
    {
      id: 4,
      icon: <Target size={36} />,
      title: 'Precisão',
      desc: 'Atenção minuciosa aos detalhes para entregar resultados que superam expectativas.'
    }
  ];

  return (
    <section className={styles.differentials}>
      <div className="container">
        <h2 className={`${styles.title} reveal`}>Por que escolher a <span className="gold-text">S&S?</span></h2>
        
        <div className={styles.grid}>
          {diffs.map((diff, index) => (
            <div 
              key={diff.id} 
              className={`${styles.card} reveal reveal-delay-${(index % 4) + 1}`}
            >
              <div className={styles.iconWrapper}>
                {diff.icon}
              </div>
              <h3 className={styles.cardTitle}>{diff.title}</h3>
              <p className={styles.cardDesc}>{diff.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentials;
