import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as CANNON from 'cannon-es';
import { Vector3 } from 'three';
import { playSound } from './AudioPlayer';

interface BulletProps {
  position: Vector3;
  direction: Vector3;
  world: CANNON.World;
  onFinish: () => void;
}

export const Bullet = ({ position, direction, world, onFinish }: BulletProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const body = useMemo(() => {
    const b = new CANNON.Body({
      mass: 0.1,
      shape: new CANNON.Sphere(0.1),
      position: new CANNON.Vec3(position.x, position.y, position.z),
      velocity: new CANNON.Vec3(direction.x * 40, direction.y * 40, direction.z * 40),
    });
    return b;
  }, []);

  useEffect(() => {
    world.addBody(body);
    const collideHandler = () => {
        playSound('hit');
        onFinish();
    };
    body.addEventListener('collide', collideHandler);
    return () => {
        body.removeEventListener('collide', collideHandler);
        world.removeBody(body);
    };
  }, [world, body]);

  const life = useRef(0);

  useFrame((state, delta) => {
    life.current += delta;
    if (life.current > 2) {
      onFinish();
    }
    if (meshRef.current) {
        meshRef.current.position.set(body.position.x, body.position.y, body.position.z);
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.1, 8, 8]} />
      <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={2} />
    </mesh>
  );
};