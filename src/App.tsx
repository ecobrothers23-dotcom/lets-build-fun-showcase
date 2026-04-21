import React, { Suspense, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as CANNON from 'cannon-es';
import { Sky, PointerLockControls, Stars, Environment } from '@react-three/drei';
import { World } from './components/World';
import { Player } from './components/Player';
import { UI } from './components/UI';
import { AudioPlayer } from './components/AudioPlayer';

const PhysicsScene = () => {
  const world = useMemo(() => {
    const w = new CANNON.World();
    w.gravity.set(0, -20, 0);
    return w;
  }, []);

  useFrame((state, delta) => {
    world.step(1 / 60, delta, 3);
  });

  return (
    <>
      <Player world={world} />
      <World world={world} />
    </>
  );
};

function App() {
  const [gameStarted, setGameStarted] = useState(false);

  return (
    <div className="w-full h-screen bg-black overflow-hidden select-none">
      {!gameStarted ? (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-gray-900 text-white p-4">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900 via-transparent to-transparent"></div>
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter text-blue-400 drop-shadow-2xl">VOXEL MILITIA</h1>
          <p className="mb-8 text-xl text-gray-400 text-center max-w-md">
            Mini Militia combat in a destructible Minecraft world.
          </p>
          <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
            <div className="border border-white/10 bg-white/5 p-3 rounded-lg backdrop-blur-sm">
              <span className="font-bold block text-blue-300">WASD</span> Move Character
            </div>
            <div className="border border-white/10 bg-white/5 p-3 rounded-lg backdrop-blur-sm">
              <span className="font-bold block text-blue-300">SPACE</span> Fly Jetpack
            </div>
            <div className="border border-white/10 bg-white/5 p-3 rounded-lg backdrop-blur-sm">
              <span className="font-bold block text-blue-300">CLICK</span> Fire Weapon
            </div>
            <div className="border border-white/10 bg-white/5 p-3 rounded-lg backdrop-blur-sm">
              <span className="font-bold block text-blue-300">ESC</span> Pause / Mouse
            </div>
          </div>
          <button
            onClick={() => setGameStarted(true)}
            className="px-12 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-2xl transition-all transform hover:scale-105 active:scale-95 shadow-2xl shadow-blue-500/40"
          >
            PLAY OFFLINE
          </button>
        </div>
      ) : (
        <>
          <Canvas shadows camera={{ fov: 60 }}>
            <Sky sunPosition={[100, 20, 100]} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <ambientLight intensity={1.5} />
            <pointLight position={[10, 20, 10]} castShadow intensity={2} />
            <PhysicsScene />
            <PointerLockControls />
            <Suspense fallback={null}>
              <Environment preset="night" />
            </Suspense>
          </Canvas>
          <UI />
        </>
      )}
      <AudioPlayer />
    </div>
  );
}

export default App;