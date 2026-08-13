import styles from './Equipment.module.css';
import eqImg from '../assets/images/equipment.jpg';
import { CheckCircle } from 'lucide-react';

const Equipment = () => {
  const equipmentsList = [
    "Retroescavadeira",
    "Empilhadeira",
    "Betoneira",
    "Andaimes",
    "Marteletes",
    "Furadeiras e parafusadeiras profissionais",
    "Serras elétricas e esmerilhadeiras",
    "Equipamentos de medição e nivelamento"
  ];

  return (
    <section id="equipamentos" className={styles.equipment}>
      <div className={`container ${styles.eqContainer}`}>
        <div className={`${styles.content} reveal`}>
          <h2 className={styles.title}>
            Estrutura para executar com <span className="gold-text">eficiência.</span>
          </h2>
          <p className={styles.desc}>
            A S e S Construções dispõe de equipamentos que proporcionam mais eficiência, segurança e agilidade na execução das obras.
          </p>
          
          <ul className={styles.list}>
            {equipmentsList.map((item, index) => (
              <li key={index} className={`${styles.listItem} reveal reveal-delay-${(index % 4) + 1}`}>
                <CheckCircle size={20} className={styles.icon} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        
        <div className={`${styles.imageWrapper} reveal reveal-delay-2`}>
          <div className={styles.pattern}></div>
          <img src={eqImg} alt="Equipamentos S&S Construções" className={styles.image} />
        </div>
      </div>
    </section>
  );
};

export default Equipment;
