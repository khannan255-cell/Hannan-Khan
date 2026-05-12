import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ScrollControls, Scroll, Float, MeshTransmissionMaterial, Sparkles, Environment } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

function Scene() {
  const mesh = useRef();
  useFrame((state) => {
    mesh.current.rotation.y = THREE.MathUtils.lerp(mesh.current.rotation.y, state.mouse.x * 0.3, 0.05);
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, -state.mouse.y * 0.3, 0.05);
  });

  return (
    <>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh ref={mesh}>
          <torusKnotGeometry args={[1, 0.3, 128, 32]} />
          <MeshTransmissionMaterial 
            thickness={0.2} anisotropy={1} chromaticAberration={0.04} 
            distortion={0.3} color="#6366f1" roughness={0.1}
          />
        </mesh>
      </Float>
      <Sparkles count={100} scale={10} size={2} speed={0.3} color="#6366f1" />
    </>
  );
}

export default function App() {
  return (
    <div className="bg-[#050505] text-white">
      <Canvas className="fixed inset-0 pointer-events-none" camera={{ position: [0, 0, 5] }}>
        <Suspense fallback={null}>
          <Scene />
          <Environment preset="city" />
        </Suspense>
      </Canvas>

      <ScrollControls pages={4} damping={0.1}>
        <Scroll html className="w-full">
          {/* HERO */}
          <section className="h-screen flex flex-col justify-center px-10 md:px-32">
            <motion.h1 
              initial={{ y: 100, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
              className="text-8xl md:text-[12rem] font-black leading-none font-syne">
              HANNAN<br/><span className="text-transparent border-t border-b border-white/20 px-2" style={{ WebkitTextStroke: '1px white' }}>KHAN</span>
            </motion.h1>
            <p className="text-indigo-400 tracking-[0.5em] mt-6 font-light uppercase">Sr. Creative Designer & Art Director</p>
          </section>

          {/* EXPERIENCE BOXES */}
          <section className="min-h-screen py-20 px-10 md:px-32">
            <h2 className="text-5xl font-syne mb-16">The Legacy</h2>
            <div className="space-y-24">
              <div className="border-l-2 border-indigo-500 pl-8">
                <span className="text-gray-500">2024 - Present</span>
                <h3 className="text-4xl font-bold">NUKTA PAKISTAN</h3>
                <p className="text-xl text-gray-400">Leading Social Media Design & Visual Strategy.</p>
              </div>
              <div className="border-l-2 border-white/20 pl-8">
                <span className="text-gray-500">2016 - 2024</span>
                <h3 className="text-4xl font-bold">DARAZ (ALIBABA GROUP)</h3>
                <p className="text-xl text-gray-400">Campaigns for KFC, Pepsi, and Flash Sales.</p>
              </div>
            </div>
          </section>

          {/* BEHANCE CALL TO ACTION */}
          <section className="h-screen flex items-center justify-center text-center">
            <div>
              <h2 className="text-6xl font-syne mb-8">Ready for Next?</h2>
              <a 
                href="https://www.behance.net/hannankhan29" 
                target="_blank"
                className="px-12 py-4 bg-indigo-600 hover:bg-white hover:text-black transition-all rounded-full text-xl font-bold"
              >
                Explore Behance Portfolio
              </a>
            </div>
          </section>
        </Scroll>
      </ScrollControls>
    </div>
  );
}