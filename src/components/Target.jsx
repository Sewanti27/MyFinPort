import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

// Drawn in code rather than loaded from a remote model: a failed model
// request throws during render and blanks the entire page.
const RINGS = [
  { radius: 1, color: '#d62828' },
  { radius: 0.8, color: '#ffffff' },
  { radius: 0.6, color: '#d62828' },
  { radius: 0.4, color: '#ffffff' },
  { radius: 0.2, color: '#d62828' },
];

const Target = (props) => {
  const targetRef = useRef();

  useGSAP(() => {
    gsap.to(targetRef.current.position, {
      y: targetRef.current.position.y + 0.5,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
    });
  });

  return (
    <group {...props} ref={targetRef} rotation={[0, Math.PI / 5, 0]} scale={1.5}>
      <group position={[0, 1.6, 0]}>
        {RINGS.map(({ radius, color }, index) => (
          <mesh key={radius} position={[0, 0, index * 0.03]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[radius, radius, 0.12, 48]} />
            <meshStandardMaterial color={color} />
          </mesh>
        ))}
      </group>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.45, 0.75, -0.15]} rotation={[0, 0, side * 0.25]}>
          <boxGeometry args={[0.12, 1.7, 0.12]} />
          <meshStandardMaterial color="#8b5a2b" />
        </mesh>
      ))}
    </group>
  );
};

export default Target;
