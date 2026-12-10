import GoldenDog from './dogs/GoldenDog';
import WhiteBrownDog from './dogs/WhiteBrownDog';

export default function DogCharacter({
  variant = 'golden',
  phase = 'walk',
  facing = 1,
  speed = 1,
}) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        transform: `scaleX(${facing})`,
        transition: 'transform 0.35s ease',
      }}
    >
      {variant === 'golden' ? (
        <GoldenDog phase={phase} speed={speed} />
      ) : (
        <WhiteBrownDog phase={phase} speed={speed} />
      )}
    </div>
  );
}
