import React, { useState, useCallback, useMemo, useEffect } from 'react';
import * as CANNON from 'cannon-es';

interface CubeProps {
  position: [number, number, number];
  type: string;
  world: CANNON.World;
  onHit: () => void;
}

const Cube = ({ position, type, world, onHit }: CubeProps) => {
  const body = useMemo(() => {
    const b = new CANNON.Body({
      type: CANNON.Body.STATIC,
      shape: new CANNON.Box(new CANNON.Vec3(0.5, 0.5, 0.5)),
      position: new CANNON.Vec3(position[0], position[1], position[2]),
    });
    return b;
  }, []);

  useEffect(() => {
    world.addBody(body);
    const collideHandler = (e: any) => {
        // Bullets have mass 0.1
        if (e.body.mass === 0.1) {
            onHit();
        }
    };
    body.addEventListener('collide', collideHandler);
    return () => {
        body.removeEventListener('collide', collideHandler);
        world.removeBody(body);
    };
  }, [world, body]);

  const color = useMemo(() => {
    switch (type) {
      case 'grass': return '#4ade80';
      case 'dirt': return '#78350f';
      case 'stone': return '#6b7280';
      case 'lava': return '#ef4444';
      default: return '#ffffff';
    }
  }, [type]);

  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

export const World = ({ world }: { world: CANNON.World }) => {
  const [cubes, setCubes] = useState(() => {
    const size = 10;
    const items: { id: string; position: [number, number, number]; type: string }[] = [];
    for (let x = -size; x < size; x++) {
      for (let z = -size; z < size; z++) {
        items.push({ id: `${x}-0-${z}`, position: [x, 0, z], type: 'grass' });
        
        if (Math.random() > 0.92) {
          const height = Math.floor(Math.random() * 3) + 1;
          for (let y = 1; y <= height; y++) {
            items.push({ id: `${x}-${y}-${z}`, position: [x, y, z], type: 'stone' });
          }
        }
      }
    }
    return items;
  });

  const removeCube = useCallback((id: string) => {
    setCubes((prev) => prev.filter((cube) => cube.id !== id));
  }, []);

  return (
    <group>
      {cubes.map((cube) => (
        <Cube 
          key={cube.id} 
          position={cube.position} 
          type={cube.type} 
          world={world}
          onHit={() => removeCube(cube.id)} 
        />
      ))}
    </group>
  );
};