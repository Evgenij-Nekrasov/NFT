import { motion } from 'framer-motion';
import styles from './Loader.module.scss';

const Loader = () => {
  return (
    <div className={styles.loader}>
      <motion.div
        className={styles.spinner}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      <span className={styles.text}>Loading NFTs...</span>
    </div>
  );
};

export default Loader;
