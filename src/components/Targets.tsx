import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import { useStore } from '../hooks/useStore';
import { SoundManager } from '../utils/SoundManager';
import { Float, Text } from '@react-three/drei';

const Target: React.FC<{ id: number; pos: [number, number, number]; health: number }> = ({ id, pos, health }) => {
  const hitTarget = useStore((state) => state.hitTarget);
  const addScore = useStore((state) => state.addScore);
  const bullets = useStore((state) => state.bullets);
  const removeBullet = useStore((state) => state.removeBullet);
  const targetPos = new Vector3(...pos);

  useFrame(() => {
    // Manual collision detection with bullets
    bullets.forEach(bullet => {
        const bPos = new Vector3(...bullet.pos);
        if (bPos.distanceTo(targetPos) < 1.0) {
            hitTarget(id, 20);
            removeBullet(bullet.id);
            if (health <= 20) {
                addScore(100);
                SoundManager.play('explode');
            }
        }
    });
  });

  return (
    <group position={pos}>
      <Float speed={5} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh castShadow>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial 
            color={health > 50 ? "#ef4444" : "#f97316"} 
          />
        </mesh>
      </Float>
      <Text
        position={[0, 1.2, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
      >
        {Math.ceil(health)} HP
      </Text>
    </group>
  );
};

export const Targets: React.FC = () => {
  const targets = useStore((state) => state.targets);
  return (
    <>
      {targets.map((t) => (
        <Target key={t.id} {...t} />
      ))}
    </>
  );
};