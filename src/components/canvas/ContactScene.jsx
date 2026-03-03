import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function WaveGrid() {
  const geo = useRef();
  const count = 30;

  useFrame(({ clock }) => {
    if (!geo.current) return;
    const t = clock.getElapsedTime();
    const pos = geo.current.attributes.position.array;
    let i = 0;
    for (let x = 0; x <= count; x++) {
      for (let z = 0; z <= count; z++) {
        const xPos = (x - count / 2) * 0.4;
        const zPos = (z - count / 2) * 0.4;
        const dist = Math.sqrt(xPos * xPos + zPos * zPos);
        pos[i * 3 + 1] = Math.sin(dist * 1.5 - t * 2) * 0.3;
        i++;
      }
    }
    geo.current.attributes.position.needsUpdate = true;
  });

  const vertexCount = (count + 1) * (count + 1);
  const positions = new Float32Array(vertexCount * 3);
  let i = 0;
  for (let x = 0; x <= count; x++) {
    for (let z = 0; z <= count; z++) {
      positions[i * 3] = (x - count / 2) * 0.4;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = (z - count / 2) * 0.4;
      i++;
    }
  }

  return (
    <points>
      <bufferGeometry ref={geo}>
        <bufferAttribute
          attach="attributes-position"
          count={vertexCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#4f8ef7"
        size={0.04}
        sizeAttenuation
        transparent
        opacity={0.6}
      />
    </points>
  );
}

function ContactGlobe() {
  const mesh = useRef();
  useFrame(({ clock }) => {
    if (mesh.current) mesh.current.rotation.y = clock.getElapsedTime() * 0.3;
  });
  return (
    <mesh ref={mesh} position={[0, 1, 0]}>
      <sphereGeometry args={[1.5, 32, 32]} />
      <meshStandardMaterial
        color="#0a0a2a"
        wireframe
        emissive="#4f8ef7"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

// Just the 3D content — no Canvas wrapper
export default function ContactSceneContent() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 0]} intensity={2} color="#00d4ff" />
      <pointLight position={[0, -5, 0]} intensity={1} color="#9b59b6" />
      <WaveGrid />
      <ContactGlobe />
    </>
  );
}
