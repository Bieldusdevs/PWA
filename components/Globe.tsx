'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getHotspots } from '@/lib/virusData';
import { latLngToVector3 } from '@/lib/utils';
import {
  globeVertexShader,
  globeFragmentShader,
  hotspotVertexShader,
  hotspotFragmentShader,
} from './shaders/globeShader';

function GlobeMesh() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const pointsRef = useRef<THREE.Points>(null!);
  const atmosphereRef = useRef<THREE.Mesh>(null!);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDisplaceAmp: { value: 0.06 },
      uColorDeep: { value: new THREE.Color('#0a1428') },
      uColorLand: { value: new THREE.Color('#1e3a5f') },
      uColorGlow: { value: new THREE.Color('#5eead4') },
    }),
    []
  );

  const hotspotUniforms = useMemo(
    () => ({ uTime: { value: 0 } }),
    []
  );

  const { pointGeometry } = useMemo(() => {
    const hotspots = getHotspots();
    const radius = 1.0;
    const positions = new Float32Array(hotspots.length * 3);
    const intensities = new Float32Array(hotspots.length);
    const sizes = new Float32Array(hotspots.length);
    const colors = new Float32Array(hotspots.length * 3);

    hotspots.forEach((h, i) => {
      const [x, y, z] = latLngToVector3(h.lat, h.lng, radius * 1.02);
      positions[i * 3 + 0] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      intensities[i] = h.intensity;
      sizes[i] = 6 + h.intensity * 10;
      const c = new THREE.Color(h.color);
      colors[i * 3 + 0] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aIntensity', new THREE.BufferAttribute(intensities, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    return { pointGeometry: geo };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    uniforms.uTime.value = t;
    hotspotUniforms.uTime.value = t;
    if (meshRef.current) meshRef.current.rotation.y = t * 0.06;
    if (pointsRef.current) pointsRef.current.rotation.y = t * 0.06;
    if (atmosphereRef.current) atmosphereRef.current.rotation.y = t * 0.04;
  });

  return (
    <group>
      <Stars radius={50} depth={50} count={2500} factor={4} fade speed={1} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 3, 5]} intensity={1.1} color="#5eead4" />
      <directionalLight position={[-5, -2, -3]} intensity={0.6} color="#a78bfa" />

      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 64]} />
        <shaderMaterial
          vertexShader={globeVertexShader}
          fragmentShader={globeFragmentShader}
          uniforms={uniforms}
          transparent
        />
      </mesh>

      <mesh ref={atmosphereRef} scale={1.18}>
        <icosahedronGeometry args={[1, 32]} />
        <shaderMaterial
          vertexShader={globeVertexShader}
          fragmentShader={/* glsl */ `
            precision highp float;
            varying vec3 vNormal;
            uniform vec3 uColorGlow;
            void main() {
              float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.6);
              gl_FragColor = vec4(uColorGlow, 1.0) * intensity;
            }
          `}
          uniforms={{
            uColorGlow: { value: new THREE.Color('#5eead4') },
            uTime: { value: 0 },
            uDisplaceAmp: { value: 0 },
          }}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
        />
      </mesh>

      <points ref={pointsRef} geometry={pointGeometry}>
        <shaderMaterial
          vertexShader={hotspotVertexShader}
          fragmentShader={hotspotFragmentShader}
          uniforms={hotspotUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <Orbits />
    </group>
  );
}

function Orbits() {
  const groupRef = useRef<THREE.Group>(null!);
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.03;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.15;
    }
  });
  const orbits = useMemo(() => {
    return [
      { radius: 1.45, color: '#5eead4' },
      { radius: 1.63, color: '#a78bfa' },
      { radius: 1.81, color: '#fb7185' },
    ];
  }, []);
  return (
    <group ref={groupRef}>
      {orbits.map((o, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[o.radius, 0.0035, 8, 128]} />
          <meshBasicMaterial color={o.color} transparent opacity={0.35} />
        </mesh>
      ))}
    </group>
  );
}

export default function Globe() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 3.4], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
        dpr={[1, 2]}
      >
        <GlobeMesh />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={true}
          autoRotate
          autoRotateSpeed={0.45}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI - Math.PI / 3}
        />
      </Canvas>
    </div>
  );
}
