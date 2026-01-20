import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows, Text3D, Center } from '@react-three/drei';

const FloatingText = () => {
    const meshRef = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = Math.sin(time / 2) * 0.1;
            meshRef.current.rotation.y = Math.sin(time / 3) * 0.3; // Gentle swaying
        }
    });

    return (
        <group>
            <Center>
                <Text3D
                    ref={meshRef}
                    font="https://raw.githubusercontent.com/mrdoob/three.js/master/examples/fonts/optimer_bold.typeface.json"
                    size={0.8}
                    height={0.2}
                    curveSegments={12}
                    bevelEnabled
                    bevelThickness={0.02}
                    bevelSize={0.02}
                    bevelOffset={0}
                    bevelSegments={5}
                >
                    La Senora
                    <meshStandardMaterial
                        color="#D4AF37"
                        roughness={0.1}
                        metalness={1}
                        emissive="#D4AF37"
                        emissiveIntensity={0.1}
                    />
                </Text3D>
            </Center>
            <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
        </group>
    );
};

const Hero3D = () => {
    return (
        <div className="w-full h-full absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={2} castShadowColor="#ffffff" />
                <pointLight position={[-10, -5, -10]} intensity={1} color="#D4AF37" />
                <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                    <FloatingText />
                </Float>
                <Environment preset="city" />
            </Canvas>
        </div>
    );
};

export default Hero3D;
