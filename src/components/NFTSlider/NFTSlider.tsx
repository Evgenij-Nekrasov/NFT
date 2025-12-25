import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchNFTs } from '../../store/nftSlice';
import NFTCard from '../NFTCard';
import Loader from '../Loader';
import styles from './NFTSlider.module.scss';

const NFTSlider = () => {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((state) => state.nft);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const controls = useAnimation();
  const sliderRef = useRef<HTMLDivElement>(null);
  const [cardWidth, setCardWidth] = useState(321);

  useEffect(() => {
    dispatch(fetchNFTs());
  }, [dispatch]);

  useEffect(() => {
    const updateCardWidth = () => {
      if (window.innerWidth < 768) {
        setCardWidth(300);
      } else {
        setCardWidth(321);
      }
    };

    updateCardWidth();
    window.addEventListener('resize', updateCardWidth);
    return () => window.removeEventListener('resize', updateCardWidth);
  }, []);

  const maxIndex = Math.max(0, items.length - getVisibleCards());

  function getVisibleCards(): number {
    if (typeof window === 'undefined') return 4;
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    if (window.innerWidth < 1280) return 3;
    return 4;
  }

  const handlePrev = () => {
    const newIndex = Math.max(0, currentIndex - 1);
    setCurrentIndex(newIndex);
    controls.start({ x: -newIndex * cardWidth });
  };

  const handleNext = () => {
    const newIndex = Math.min(maxIndex, currentIndex + 1);
    setCurrentIndex(newIndex);
    controls.start({ x: -newIndex * cardWidth });
  };

  const handleDragEnd = (_: never, info: PanInfo) => {
    setIsDragging(false);
    const threshold = 100;
    const velocity = info.velocity.x;
    const offset = info.offset.x;

    if (offset < -threshold || velocity < -500) {
      handleNext();
    } else if (offset > threshold || velocity > 500) {
      handlePrev();
    } else {
      controls.start({ x: -currentIndex * cardWidth });
    }
  };

  if (loading) {
    return (
      <section className={styles.section} id="discover">
        <div className={styles.background}></div>
        <div className={styles.container}>
          <h2 className={styles.title}>Weekly - Top NFT</h2>
          <Loader />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className={styles.section} id="discover">
        <div className={styles.background}></div>
        <div className={styles.container}>
          <h2 className={styles.title}>Weekly - Top NFT</h2>
          <div className={styles.error}>
            <p>Failed to load NFTs: {error}</p>
            <button className={styles.retryBtn} onClick={() => dispatch(fetchNFTs())}>
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section} id="discover">
      <div className={styles.background}></div>
      <div className={styles.container}>
        <h2 className={styles.title}>Weekly - Top NFT</h2>

        <div className={styles.sliderWrapper}>
          <motion.div
            ref={sliderRef}
            className={styles.slider}
            drag="x"
            dragConstraints={{
              left: -maxIndex * cardWidth,
              right: 0,
            }}
            dragElastic={0.1}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={handleDragEnd}
            animate={controls}
            style={{ x: -currentIndex * cardWidth }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {items.map((nft) => (
              <div
                key={nft.id}
                className={styles.slide}
                style={{ pointerEvents: isDragging ? 'none' : 'auto' }}
              >
                <NFTCard nft={nft} />
              </div>
            ))}
          </motion.div>
        </div>

        <div className={styles.navigation}>
          <button
            className={styles.navBtn}
            onClick={handlePrev}
            disabled={currentIndex === 0}
            aria-label="Previous"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className={styles.separator}></div>

          <button
            className={styles.navBtn}
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            aria-label="Next"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 18L15 12L9 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default NFTSlider;
