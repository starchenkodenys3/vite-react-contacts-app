import { Counter } from '../redux/counter/Counter';
import styles from './AboutPage.module.scss';

export const AboutPage = () => {
  
  return (
    <>
    <div className={styles.card}>
      <h2>About the program</h2>
          <p>An educational "Contact List" application built using a stack of React, TypeScript, Vite, React Router, and TanStack Query.</p>
          <p>Author: Denys Starchenko</p>  
      </div>
    <Counter />
    </>
  );
};