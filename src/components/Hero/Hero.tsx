import { motion } from 'framer-motion';
import styles from './Hero.module.scss';

const Hero = () => {
  const stats = [
    { value: '430K+', label: 'Art Works' },
    { value: '159K+', label: 'Creators' },
    { value: '87K+', label: 'Collections' },
  ];

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <motion.div
            className={styles.textBlock}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.overline}></div>

            <h1 className={styles.title}>
              Discover And Create NFTs
            </h1>

            <p className={styles.subtitle}>
              <span className={styles.subtitleText}>
                Discover, Create and Sell NFTs On Our NFT Marketplace With Over
                Thousands Of NFTs And Get a{' '}
              </span>
              <span className={styles.subtitleHighlight}>$20 bonus</span>
              <span className={styles.subtitleText}>.</span>
            </p>

            <div className={styles.buttons}>
              <motion.button
                className={styles.btnPrimary}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                EXPLORE MORE
              </motion.button>
              <motion.button
                className={styles.btnOutline}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                CREATE NFT
              </motion.button>
            </div>

            <div className={styles.stats}>
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className={styles.statItem}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className={styles.imageBlock}>
            <motion.div
              className={styles.mainImageWrapper}
              initial={{ opacity: 0, x: 200 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            >
              <img
                className={styles.mainImage}
                src="https://c.animaapp.com/mjlrlo2zdFtAv9/img/rectangle-3-3.png"
                alt="Featured NFT"
              />
            </motion.div>

            <motion.div
              className={styles.secondaryImageWrapper}
              initial={{ opacity: 0, x: 200 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            >
              <img
                className={styles.secondaryImage}
                src="https://c.animaapp.com/mjlrlo2zdFtAv9/img/rectangle-3-2.png"
                alt="NFT artwork"
              />
            </motion.div>

            <motion.div
              className={styles.smallImageWrapper}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            >
              <img
                className={styles.smallImage}
                src="https://c.animaapp.com/mjlrlo2zdFtAv9/img/group-427320330.png"
                alt="NFT artwork"
              />
            </motion.div>

            <motion.img
              className={styles.arrow}
              src="https://c.animaapp.com/mjlrlo2zdFtAv9/img/arrow-01.png"
              alt=""
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
