import styles from './WorkProcess.module.css';

const WorkProcess = () => {
  const steps = [
    { num: '01', title: 'Primeiro contato', desc: 'Entendemos sua demanda inicial.' },
    { num: '02', title: 'Entendimento do projeto', desc: 'Análise detalhada das suas necessidades e expectativas.' },
    { num: '03', title: 'Planejamento e orçamento', desc: 'Elaboração de cronograma e proposta comercial transparente.' },
    { num: '04', title: 'Execução da obra', desc: 'Mão na massa com acompanhamento rigoroso de qualidade.' },
    { num: '05', title: 'Entrega', desc: 'Seu projeto finalizado no prazo e superando expectativas.' },
  ];

  return (
    <section className={styles.process}>
      <div className="container">
        <h2 className={`section-title reveal`}>Nosso processo de <span className="gold-text">trabalho.</span></h2>
        
        <div className={styles.timeline}>
          {steps.map((step, index) => (
            <div 
              key={step.num} 
              className={`${styles.step} reveal reveal-delay-${(index % 4) + 1}`}
            >
              <div className={styles.stepNum}>{step.num}</div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
              {index < steps.length - 1 && <div className={styles.connector}></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
