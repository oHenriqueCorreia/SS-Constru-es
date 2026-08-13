import styles from './WorksTypes.module.css';
import resImg from '../assets/images/residential.jpg';
import comImg from '../assets/images/commercial.jpg';
import rurImg from '../assets/images/rural.jpg';

const WorksTypes = () => {
  const types = [
    {
      id: 'residencial',
      title: 'Residencial',
      desc: 'Casas de alto padrão, sobrados e reformas com acabamento impecável.',
      img: resImg
    },
    {
      id: 'comercial',
      title: 'Comercial',
      desc: 'Salas, escritórios e fachadas projetadas para impressionar seus clientes.',
      img: comImg
    },
    {
      id: 'rural',
      title: 'Rural',
      desc: 'Estruturas, decks e pergolados que integram conforto à natureza.',
      img: rurImg
    }
  ];

  return (
    <section className={styles.worksTypes}>
      <div className="container">
        <div className={styles.typesGrid}>
          {types.map((type, index) => (
            <div 
              key={type.id} 
              className={`${styles.typeCard} reveal reveal-delay-${index + 1}`}
            >
              <div className={styles.imgWrapper}>
                <img src={type.img} alt={type.title} className={styles.image} />
                <div className={styles.overlay}></div>
              </div>
              <div className={styles.content}>
                <h3 className={styles.title}>{type.title}</h3>
                <p className={styles.desc}>{type.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorksTypes;
