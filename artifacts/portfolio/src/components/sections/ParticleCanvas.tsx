import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

function ParticleBackground() {
  const ref = useRef<any>(null);
  const [sphere] = useState(() => {
    const pts = random.inSphere(new Float32Array(3000), { radius: 1.5 }) as Float32Array;
    // Safety check for NaN values
    for (let i = 0; i < pts.length; i++) {
      if (isNaN(pts[i])) pts[i] = 0;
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
