import { motion } from 'framer-motion';

export default function GoldenDog({ phase = 'walk', speed = 1 }) {
  const isWalking = phase === 'walk';
  const isSitting = phase === 'sit' || phase === 'interact';
  const isInteracting = phase === 'interact';

  const walkCycle = 0.52 / speed;

  const bodyAnimate = isWalking
    ? { y: [0, -4, 0], rotate: [0, -1.4, 0] }
    : isSitting
      ? { y: 12, rotate: -10 }
      : { y: 0, rotate: 0 };

  const bodyTransition = isWalking
    ? { duration: walkCycle, repeat: Infinity, ease: 'easeInOut' }
    : { duration: 0.45 / speed, ease: 'easeOut' };

  const headAnimate = isWalking
    ? { y: [0, -1.8, 0], rotate: [0, 2.2, 0] }
    : isInteracting
      ? { y: -2.5, rotate: [0, 14, 11, 0] }
      : isSitting
        ? { y: 0, rotate: [0, 3, 0] }
        : { y: 0, rotate: 0 };

  const headTransition = isWalking
    ? { duration: walkCycle, repeat: Infinity, ease: 'easeInOut' }
    : isInteracting
      ? { duration: 1.8 / speed, repeat: Infinity, ease: 'easeInOut' }
      : isSitting
        ? { duration: 2.2 / speed, repeat: Infinity, ease: 'easeInOut' }
        : { duration: 0.4 / speed, ease: 'easeOut' };

  const tailAnimate = isInteracting
    ? { rotate: [-18, 28, -18] }
    : isWalking
      ? { rotate: [-10, 17, -10] }
      : { rotate: [-7, 13, -7] };

  const tailTransition = {
    duration: (isInteracting ? 0.32 : 0.48) / speed,
    repeat: Infinity,
    ease: 'easeInOut',
  };

  return (
    <svg
      viewBox="0 0 220 180"
      className="kp-dog-svg"
      role="img"
      aria-label="Cute anime golden cream dog"
    >
      <defs>
        <linearGradient id="kp-golden-fur" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFEBB8" />
          <stop offset="60%" stopColor="#FAD689" />
          <stop offset="100%" stopColor="#E9B862" />
        </linearGradient>
        <linearGradient id="kp-golden-shade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E9B862" />
          <stop offset="100%" stopColor="#D39D46" />
        </linearGradient>
        <radialGradient id="kp-golden-iris" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#5C3A21" />
          <stop offset="65%" stopColor="#2B180C" />
          <stop offset="100%" stopColor="#1B0E07" />
        </radialGradient>
      </defs>

      {/* Soft Ground Shadow */}
      <ellipse cx="110" cy="166" rx="58" ry="8" fill="rgba(25, 18, 16, 0.16)" />

      {/* Back Far Leg */}
      <motion.g
        style={{ originX: '74px', originY: '120px' }}
        animate={
          isWalking
            ? { rotate: [-21, 21, -21] }
            : isSitting
              ? { rotate: 48, y: 6, x: 4 }
              : { rotate: 0, y: 0, x: 0 }
        }
        transition={
          isWalking
            ? { duration: walkCycle, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.45 / speed, ease: 'easeOut' }
        }
      >
        <path
          d="M66 118 C62 135, 62 150, 66 160 C69 164, 82 164, 84 158 C85 148, 82 134, 80 118 Z"
          fill="url(#kp-golden-shade)"
          stroke="#4A321F"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Front Far Leg */}
      <motion.g
        style={{ originX: '132px', originY: '122px' }}
        animate={
          isWalking
            ? { rotate: [21, -21, 21] }
            : isSitting
              ? { rotate: 6, y: 4 }
              : { rotate: 0, y: 0 }
        }
        transition={
          isWalking
            ? { duration: walkCycle, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.45 / speed, ease: 'easeOut' }
        }
      >
        <path
          d="M126 120 C125 138, 126 152, 129 161 C132 165, 144 164, 146 159 C146 148, 142 135, 140 120 Z"
          fill="url(#kp-golden-shade)"
          stroke="#4A321F"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* Animated Torso + Tail + Head */}
      <motion.g
        style={{ originX: '105px', originY: '120px' }}
        animate={bodyAnimate}
        transition={bodyTransition}
      >
        {/* Plumed Fluffy Tail */}
        <motion.g
          style={{ originX: '64px', originY: '104px' }}
          animate={tailAnimate}
          transition={tailTransition}
        >
          <path
            d="M64 104 C42 97, 26 76, 35 62 C42 52, 54 58, 56 68 C61 62, 66 68, 64 80 C66 88, 67 96, 69 102 Z"
            fill="url(#kp-golden-fur)"
            stroke="#4A321F"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M39 67 C44 65, 50 70, 52 77"
            fill="none"
            stroke="#FFF7E2"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Fluffy Golden Cream Body */}
        <path
          d="M59 104 C57 81, 82 73, 114 77 C137 79, 153 94, 148 114 C144 130, 124 135, 98 135 C73 135, 59 124, 59 104 Z"
          fill="url(#kp-golden-fur)"
          stroke="#4A321F"
          strokeWidth="2.7"
          strokeLinejoin="round"
        />

        {/* Soft Belly & Chest Fluff */}
        <path
          d="M123 87 C139 91, 148 103, 142 116 C135 123, 126 121, 122 117 C118 122, 110 120, 108 113"
          fill="#FFF6DE"
          stroke="#4A321F"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Red Collar + Golden Heart Tag */}
        <path
          d="M117 81 C129 87, 139 95, 144 104"
          fill="none"
          stroke="#A80F1D"
          strokeWidth="6.2"
          strokeLinecap="round"
        />
        <circle cx="143" cy="105" r="5" fill="#F4B942" stroke="#4A321F" strokeWidth="1.8" />
        <circle cx="141.5" cy="103.5" r="1.4" fill="#FFFDF8" />

        {/* Back Near Leg */}
        <motion.g
          style={{ originX: '78px', originY: '122px' }}
          animate={
            isWalking
              ? { rotate: [21, -21, 21] }
              : isSitting
                ? { rotate: 58, y: -4, x: 10 }
                : { rotate: 0, y: 0, x: 0 }
          }
          transition={
            isWalking
              ? { duration: walkCycle, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.45 / speed, ease: 'easeOut' }
          }
        >
          <path
            d="M70 118 C67 136, 68 150, 72 160 C75 164, 89 164, 90 158 C91 148, 88 134, 85 118 Z"
            fill="url(#kp-golden-fur)"
            stroke="#4A321F"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M77 161 L77 156 M83 161 L83 156" stroke="#4A321F" strokeWidth="1.6" strokeLinecap="round" />
        </motion.g>

        {/* Front Near Leg */}
        <motion.g
          style={{ originX: '136px', originY: '120px' }}
          animate={
            isWalking
              ? { rotate: [-21, 21, -21] }
              : isSitting
                ? { rotate: 10, y: -8 }
                : { rotate: 0, y: 0 }
          }
          transition={
            isWalking
              ? { duration: walkCycle, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.45 / speed, ease: 'easeOut' }
          }
        >
          <path
            d="M130 118 C129 136, 130 151, 133 160 C136 164, 149 163, 150 158 C150 147, 146 134, 144 118 Z"
            fill="url(#kp-golden-fur)"
            stroke="#4A321F"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M138 161 L138 156 M144 160 L144 155" stroke="#4A321F" strokeWidth="1.6" strokeLinecap="round" />
        </motion.g>

        {/* Head Group */}
        <motion.g
          style={{ originX: '140px', originY: '76px' }}
          animate={headAnimate}
          transition={headTransition}
        >
          {/* Far Ear */}
          <motion.path
            d="M148 33 C164 29, 176 44, 171 65 C169 73, 159 73, 154 62 Z"
            fill="url(#kp-golden-shade)"
            stroke="#4A321F"
            strokeWidth="2.4"
            strokeLinejoin="round"
            animate={isWalking ? { rotate: [-4, 5, -4] } : { rotate: 0 }}
            transition={{ duration: walkCycle, repeat: Infinity }}
            style={{ originX: '152px', originY: '42px' }}
          />

          {/* Fluffy Anime Head */}
          <path
            d="M108 58 C106 31, 134 21, 156 27 C177 33, 185 54, 179 73 C174 87, 156 95, 136 93 C116 91, 110 77, 108 58 Z"
            fill="url(#kp-golden-fur)"
            stroke="#4A321F"
            strokeWidth="2.7"
            strokeLinejoin="round"
          />

          {/* Cute Cheek Fluff Tufts */}
          <path
            d="M112 72 C104 70, 104 63, 110 61"
            fill="url(#kp-golden-fur)"
            stroke="#4A321F"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Cute Top Head Tuft */}
          <path
            d="M133 25 C137 14, 148 16, 148 25 C154 18, 162 21, 157 29"
            fill="url(#kp-golden-fur)"
            stroke="#4A321F"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Cream Muzzle */}
          <ellipse cx="164" cy="70" rx="16.5" ry="12.5" fill="#FFF7E2" />

          {/* Rosy Cheek Blush */}
          <ellipse cx="143" cy="72" rx="7" ry="4" fill="#FF8C94" opacity="0.65" />

          {/* Expressive Eyebrow */}
          <path
            d="M145 41 Q153 36 160 41"
            fill="none"
            stroke="#8B5A2B"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Big Expressive Anime Eye (with natural blink & happy sparkle) */}
          <motion.g
            style={{ originX: '153px', originY: '54px' }}
            animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
            transition={{
              duration: 3.4,
              times: [0, 0.45, 0.48, 0.51, 1],
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <ellipse cx="153" cy="54" rx="8" ry="9.5" fill="url(#kp-golden-iris)" />
            <ellipse cx="153" cy="57.5" rx="4.5" ry="3.2" fill="#8C522B" opacity="0.55" />
            <circle cx="156" cy="49.8" r="3.3" fill="#FFFFFF" />
            <circle cx="150.2" cy="57.8" r="1.5" fill="#FFFFFF" />
          </motion.g>

          {/* Cute Nose with Highlight & Happy Smile */}
          <ellipse cx="174.5" cy="65.5" rx="4.8" ry="3.5" fill="#3D2618" />
          <ellipse cx="173.2" cy="64.5" rx="1.6" ry="0.9" fill="#FFFFFF" opacity="0.6" />
          <path
            d="M163 73.5 Q168.5 79 174 72.5"
            fill="none"
            stroke="#4A321F"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          {isInteracting && (
            <path
              d="M165.5 75.5 C165.5 83, 173 83, 173 74.5 Z"
              fill="#FF7B89"
              stroke="#4A321F"
              strokeWidth="1.6"
            />
          )}

          {/* Near Fluffy Ear */}
          <motion.path
            d="M126 35 C109 37, 100 58, 109 75 C115 83, 128 77, 130 62 Z"
            fill="url(#kp-golden-shade)"
            stroke="#4A321F"
            strokeWidth="2.5"
            strokeLinejoin="round"
            style={{ originX: '124px', originY: '42px' }}
            animate={
              isWalking
                ? { rotate: [5, -5, 5] }
                : isInteracting
                  ? { rotate: [0, -9, 0] }
                  : { rotate: 0 }
            }
            transition={{
              duration: (isInteracting ? 0.9 : walkCycle) / speed,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.g>
      </motion.g>
    </svg>
  );
}
