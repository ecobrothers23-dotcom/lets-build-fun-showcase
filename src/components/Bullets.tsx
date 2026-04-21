import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import { useStore } from '../hooks/useStore';

const Bullet: React.FC<{ id: number; position: [number, number, number]; velocity: [number, number, number] }> = ({ id, position, velocity }) => {
  const removeBullet = useStore((state) => state.removeBullet);
  const pos = useRef(new Vector3(...position));
  const vel = useRef(new Vector3(...velocity));

  useFrame((state, delta) => {
    pos.current.add(vel.current.clone().multiplyScalar(delta));
    // Simple ground kill
    if (pos.current.y < 0 || pos.current.length() > 100) {
      removeBullet(id);
    }
  });

  return (
    <mesh position={pos.current.toArray() as [number, number, number]}>
      <sphereGeometry args={[0.1, 8, 8]} />
      <meshBasicMaterial color="yellow" />
    </mesh>
  );
};

export const Bullets: React.FC = () => {
  const bullets = useStore((state) => state.bullets);
  return (
    <>
      {bullets.map((b) => (
        <Bullet key={b.id} id={b.id} position={b.pos} velocity={b.velocity} />
      ))}
    </>
  );
};