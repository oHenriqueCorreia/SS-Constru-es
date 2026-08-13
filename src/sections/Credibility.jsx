import { useEffect, useState, useRef } from 'react';
import { config } from '../data/config';
import styles from './Credibility.module.css';

const Counter = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    let observer;
    const currentRef = counterRef.current;
    
    if (currentRef) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            let startTimestamp = null;
            const step = (timestamp) => {
              if (!startTimestamp) startTimestamp = timestamp;
              const progress = Math.min((timestamp - startTimestamp) / duration, 1);
              // easing out
              const easeOut = 1 - Math.pow(1 - progress, 3);
              setCount(Math.floor(easeOut * end));
              if (progress < 1) {
                window.requestAnimationFrame(step);
              }
            };
            window.requestAnimationFrame(step);
            observer.unobserve(currentRef);
          }
        },
        { threshold: 0.5 }
      );
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef && observer) {
        observer.unobserve(currentRef);
      }
    };
  }, [end, duration]);

  return (
    <span ref={counterRef} className={styles.number}>
      {count}{suffix}
    </span>
  );
};

const Credibility = () => {
  return (
    <section className={styles.credibility}>
      <div className={`container ${styles.grid}`}>
        {config.stats.map((stat, index) => (
          <div key={stat.id} className={`${styles.statItem} reveal reveal-delay-${index + 1}`}>
            <Counter end={stat.value} suffix={stat.suffix} />
            <p className={styles.label}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Credibility;
