import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as CANNON from 'cannon-es';
import { Vector3, Quaternion } from 'three';
import { useKeyboard } from '../hooks/useKeyboard';
import { Bullet } from './Bullet';
import { useStore } from '../hooks/useStore';
import { playSound } from './AudioPlayer';

const SPEED = 10;
const JETPACK_FORCE = 30;

export const Player = ({ world }: { world: CANNON.World }) => {
  const { camera } = useThree();
  const [bullets, setBullets] = useState<{ id: number; position: Vector3; direction: Vector3 }[]>([]);
  const { forward, backward, left, right, jump } = useKeyboard();
  const { fuel, setFuel, setHealth, health } = useStore();

  const body = useMemo(() => {
    const b = new CANNON.Body({
      mass: 1,
      shape: new CANNON.Sphere(0.5),
      position: new CANNON.Vec3(0, 10, 0),
      fixedRotation: true,
      linearDamping: 0.9,
    });
    return b;
  }, []);

  useEffect(() => {
    world.addBody(body);
    return () => world.removeBody(body);
  }, [world, body]);

  // Shooting logic
  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 0) {
        const dir = new Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
        const startPos = new Vector3(body.position.x, body.position.y, body.position.z).add(dir.clone().multiplyScalar(1.2));
        setBullets((prev) => [...prev, { id: Date.now(), position: startPos, direction: dir }]);
        playSound('shoot');
      }
    };
    window.addEventListener('mousedown', handleMouseDown);
    return () => window.removeEventListener('mousedown', handleMouseDown);
  }, [camera, body]);

  useFrame((state, delta) => {
    const direction = new Vector3();
    const frontVector = new Vector3(0, 0, Number(backward) - Number(forward));
    const sideVector = new Vector3(Number(left) - Number(right), 0, 0);

    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(SPEED)
      .applyEuler(camera.rotation);

    body.velocity.x = direction.x;
    body.velocity.z = direction.z;

    if (jump && fuel > 0) {
      body.applyForce(new CANNON.Vec3(0, JETPACK_FORCE, 0), new CANNON.Vec3(0, 0, 0));
      setFuel(Math.max(0, fuel - delta * 30));
      if (Math.random() > 0.98) playSound('jetpack');
    } else if (!jump && fuel < 100) {
      setFuel(Math.min(100, fuel + delta * 15));
    }

    // Respawn if fall
    if (body.position.y < -10) {
      body.position.set(0, 10, 0);
      body.velocity.set(0, 0, 0);
      setHealth(Math.max(0, health - 10));
    }

    camera.position.set(body.position.x, body.position.y + 0.5, body.position.z);
  });

  return (
    <>
      {bullets.map((bullet) => (
        <Bullet 
          key={bullet.id} 
          position={bullet.position} 
          direction={bullet.direction} 
          world={world}
          onFinish={() => setBullets(prev => prev.filter(b => b.id !== bullet.id))}
        />
      ))}
    </>
  );
};