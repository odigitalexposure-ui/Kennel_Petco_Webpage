import './DogAmbientDrift.css';

function PawIcon() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" fill="currentColor" aria-hidden="true">
      <ellipse cx="18" cy="22" rx="5.5" ry="7.5" transform="rotate(-15 18 22)" />
      <ellipse cx="32" cy="16" rx="5.5" ry="7.8" />
      <ellipse cx="46" cy="22" rx="5.5" ry="7.5" transform="rotate(15 46 22)" />
      <ellipse cx="11" cy="36" rx="4.8" ry="6.5" transform="rotate(-28 11 36)" />
      <path d="M32 28c-9.5 0-16.5 7.2-16.5 15.2 0 5.5 4.2 8.8 9.2 8.8 3.1 0 5-.9 7.3-.9s4.2.9 7.3.9c5 0 9.2-3.3 9.2-8.8C48.5 35.2 41.5 28 32 28z" />
    </svg>
  );
}

function BoneIcon() {
  return (
    <svg viewBox="0 0 80 40" width="100%" height="100%" fill="currentColor" aria-hidden="true">
      <path d="M16 14a7 7 0 1 1-4.8-12 7 7 0 0 1 8.5 8.5h40.6a7 7 0 1 1 8.5-8.5 7 7 0 1 1-4.8 12 7 7 0 1 1-4.8 12 7 7 0 0 1-8.5-8.5H19.7a7 7 0 1 1-8.5 8.5A7 7 0 0 1 16 26a7 7 0 0 1 0-12z" />
    </svg>
  );
}

function DogHeartIcon() {
  return (
    <svg viewBox="0 0 64 64" width="100%" height="100%" fill="currentColor" aria-hidden="true">
      <path d="M32 54S8 38.6 8 22a13.5 13.5 0 0 1 24-8.4A13.5 13.5 0 0 1 56 22c0 16.6-24 32-24 32z" />
    </svg>
  );
}

const MOTIF_TYPES = ['paw', 'bone', 'paw', 'heart', 'paw', 'bone'];
const TONE_SLOTS = ['tone-a', 'tone-b', 'tone-c'];

// Deterministic dense dog-themed snowfall particles
const SNOW_FLAKES = Array.from({ length: 34 }, (_, i) => {
  const left = ((i * 29 + 7) % 94) + 3;
  const size = 15 + ((i * 7) % 16);
  const duration = 9 + (i % 8) * 1.4;
  const delay = -((i * 1.7) % duration);
  const sway = (i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 8);
  const type = MOTIF_TYPES[i % MOTIF_TYPES.length];
  const tone = TONE_SLOTS[i % TONE_SLOTS.length];

  return {
    id: `dog-snow-${i}`,
    left: `${left}%`,
    size,
    duration: `${duration.toFixed(1)}s`,
    delay: `${delay.toFixed(1)}s`,
    sway: `${sway}px`,
    type,
    tone,
  };
});

export default function DogAmbientDrift({ isDarkBackground = true }) {
  return (
    <div
      className={`kp-ambient-drift ${isDarkBackground ? 'is-on-dark' : 'is-on-light'}`}
      aria-hidden="true"
    >
      {SNOW_FLAKES.map((flake) => (
        <span
          key={flake.id}
          className={`kp-snow-flake ${flake.tone}`}
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            '--kp-sway': flake.sway,
          }}
        >
          {flake.type === 'paw' && <PawIcon />}
          {flake.type === 'bone' && <BoneIcon />}
          {flake.type === 'heart' && <DogHeartIcon />}
        </span>
      ))}
    </div>
  );
}
