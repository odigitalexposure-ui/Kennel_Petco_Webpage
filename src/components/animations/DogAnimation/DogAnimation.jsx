import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import DogCharacter from './DogCharacter';
import './DogCharacter.css';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function DogAnimation({
  speed = 1,
  size = 170,
  mobileSize = 125,
  className = '',
}) {
  const stageRef = useRef(null);
  const isInView = useInView(stageRef, { amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();

  const [dog1, setDog1] = useState({ x: '-65vw', phase: 'walk', facing: 1 });
  const [dog2, setDog2] = useState({ x: '65vw', phase: 'walk', facing: -1 });
  const [showHeart, setShowHeart] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) {
      return undefined;
    }

    let cancelled = false;
    const t = (ms) => Math.round(ms / Math.max(0.25, speed));

    async function runSequence() {
      while (!cancelled) {
        // Reset off-screen before Scene 1
        setShowHeart(false);
        setDog1({ x: '-65vw', phase: 'walk', facing: 1 });
        setDog2({ x: '65vw', phase: 'walk', facing: -1 });
        await sleep(t(120));
        if (cancelled) break;

        // Scene 1: Entrance (walk toward center)
        setDog1({ x: '0vw', phase: 'walk', facing: 1 });
        setDog2({ x: '0vw', phase: 'walk', facing: -1 });
        await sleep(t(2800));
        if (cancelled) break;

        // Scene 2: Meeting (stop near center & sit down)
        setDog1({ x: '0vw', phase: 'sit', facing: 1 });
        setDog2({ x: '0vw', phase: 'sit', facing: -1 });
        await sleep(t(1500));
        if (cancelled) break;

        // Scene 3: Interaction (head tilt, wagging tails, heart)
        setDog1({ x: '0vw', phase: 'interact', facing: 1 });
        setDog2({ x: '0vw', phase: 'interact', facing: -1 });
        setShowHeart(true);
        await sleep(t(2700));
        if (cancelled) break;

        // Scene 4: Exit (stand up, turn, walk away)
        setShowHeart(false);
        setDog1({ x: '0vw', phase: 'stand', facing: 1 });
        setDog2({ x: '0vw', phase: 'stand', facing: -1 });
        await sleep(t(450));
        if (cancelled) break;

        setDog1({ x: '-65vw', phase: 'walk', facing: -1 });
        setDog2({ x: '65vw', phase: 'walk', facing: 1 });
        await sleep(t(2800));
        if (cancelled) break;

        // Scene 5: Pause before next loop
        await sleep(t(1100));
      }
    }

    runSequence();

    return () => {
      cancelled = true;
    };
  }, [isInView, prefersReducedMotion, speed]);

  const effectiveDog1 = prefersReducedMotion
    ? { x: '0vw', phase: 'sit', facing: 1 }
    : dog1;
  const effectiveDog2 = prefersReducedMotion
    ? { x: '0vw', phase: 'sit', facing: -1 }
    : dog2;
  const effectiveHeart = prefersReducedMotion ? true : showHeart;

  const walkDuration = 2.8 / Math.max(0.25, speed);

  return (
    <div
      ref={stageRef}
      className={`kp-dog-stage ${className}`.trim()}
      style={{
        '--kp-dog-size': `${size}px`,
        '--kp-dog-size-mobile': `${mobileSize}px`,
      }}
      aria-label="Animated anime dogs meeting and playing"
    >
      {/* Dog 1: Golden Cream Dog */}
      <motion.div
        className="kp-dog-slot is-left-dog"
        animate={{ x: effectiveDog1.x }}
        transition={{
          duration: effectiveDog1.phase === 'walk' ? walkDuration : 0.35,
          ease: 'easeInOut',
        }}
      >
        <DogCharacter
          variant="golden"
          phase={effectiveDog1.phase}
          facing={effectiveDog1.facing}
          speed={speed}
        />
      </motion.div>

      {/* Dog 2: White & Light Brown Dog */}
      <motion.div
        className="kp-dog-slot is-right-dog"
        animate={{ x: effectiveDog2.x }}
        transition={{
          duration: effectiveDog2.phase === 'walk' ? walkDuration : 0.35,
          ease: 'easeInOut',
        }}
      >
        <DogCharacter
          variant="whiteBrown"
          phase={effectiveDog2.phase}
          facing={effectiveDog2.facing}
          speed={speed}
        />
      </motion.div>

      {/* Cute Interaction Heart & Sparkles */}
      <AnimatePresence>
        {effectiveHeart && (
          <>
            <motion.div
              className="kp-dog-heart-pop"
              initial={{ opacity: 0, scale: 0.4, y: 12 }}
              animate={{ opacity: 1, scale: [0.92, 1.15, 0.95], y: [0, -7, 0] }}
              exit={{ opacity: 0, scale: 0.5, y: -8 }}
              transition={{ duration: 0.85, repeat: Infinity, repeatType: 'reverse' }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 32 32" width="100%" height="100%" fill="currentColor">
                <path d="M16 28S4 20.2 4 11.4A6.8 6.8 0 0 1 16 7.2a6.8 6.8 0 0 1 12 4.2C28 20.2 16 28 16 28z" />
              </svg>
            </motion.div>

            <motion.div
              className="kp-dog-sparkle is-left"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.1, 0.5], rotate: [0, 45, 90] }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor">
                <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6Z" />
              </svg>
            </motion.div>

            <motion.div
              className="kp-dog-sparkle is-right"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.1, 0.5], rotate: [0, -45, -90] }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 1.4, delay: 0.45, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor">
                <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6Z" />
              </svg>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
