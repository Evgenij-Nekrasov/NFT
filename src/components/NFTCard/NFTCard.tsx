import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { NFTCard as NFTCardType } from '../../types';
import { formatTimeRemaining } from '../../utils/helpers';
import styles from './NFTCard.module.scss';

interface NFTCardProps {
  nft: NFTCardType;
}

const NFTCard = ({ nft }: NFTCardProps) => {
  const [timeRemaining, setTimeRemaining] = useState(formatTimeRemaining(nft.endTime));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(formatTimeRemaining(nft.endTime));
    }, 1000);

    return () => clearInterval(timer);
  }, [nft.endTime]);

  return (
    <motion.div
      className={styles.card}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.imageWrapper}>
        <img src={nft.image} alt={nft.name} className={styles.image} />
        <div className={styles.timer}>
          <span className={styles.timerValue}>{timeRemaining}</span>
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.name}>{nft.name}</h3>

        <div className={styles.bidSection}>
          <div className={styles.bidInfo}>
            <span className={styles.bidLabel}>Current bid</span>
            <div className={styles.bidValue}>
              <svg
                className={styles.ethIcon}
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11 22C17.0751 22 22 17.0751 22 11C22 4.92487 17.0751 0 11 0C4.92487 0 0 4.92487 0 11C0 17.0751 4.92487 22 11 22Z"
                  fill="#627EEA"
                />
                <path
                  d="M11.3438 2.75V8.85062L16.4969 11.1581L11.3438 2.75Z"
                  fill="white"
                  fillOpacity="0.602"
                />
                <path d="M11.3438 2.75L6.1875 11.1581L11.3438 8.85062V2.75Z" fill="white" />
                <path
                  d="M11.3438 15.115V19.2444L16.5 12.1025L11.3438 15.115Z"
                  fill="white"
                  fillOpacity="0.602"
                />
                <path d="M11.3438 19.2444V15.1144L6.1875 12.1025L11.3438 19.2444Z" fill="white" />
                <path
                  d="M11.3438 14.1706L16.4969 11.1581L11.3438 8.85187V14.1706Z"
                  fill="white"
                  fillOpacity="0.2"
                />
                <path
                  d="M6.1875 11.1581L11.3438 14.1706V8.85187L6.1875 11.1581Z"
                  fill="white"
                  fillOpacity="0.602"
                />
              </svg>
              <span>{nft.currentBid}</span>
            </div>
          </div>
          <motion.button
            className={styles.bidButton}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            PLACE BID
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default NFTCard;
