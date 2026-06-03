import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";

function ParticleBackground() {
  const ref = useRef<any>(null);
  const [sphere] = useState(() => {
    const pts = new Float32Array(3000);
    const radius = 1.5;
    for (let i = 0; i < pts.length; i += 3) {
      // Uniform distribution within a sphere
      const u = Math.pow(Math.random(), 1 / 3);
      
      // Pick random point on unit sphere surface
      let x = Math.random() * 2 - 1;
      let y = Math.random() * 2 - 1;
      let z = Math.random() * 2 - 1;
      
      let mag = Math.sqrt(x * x + y * y + z * z);
      if (mag === 0) {
        x = 0;
        y = 0;
        z = 1;
        mag = 1;
      }
      
      pts[i] = (x / mag) * u * radius;
      pts[i + 1] = (y / mag) * u * radius;
      pts[i + 2] = (z / mag) * u * radius;
    }
    return pts;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#8B5CF6"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export default function ParticleCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 1] }}>
      <ParticleBackground />
    </Canvas>
  );
}
