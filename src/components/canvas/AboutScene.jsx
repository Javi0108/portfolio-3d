import { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Html, Decal, useTexture, Text } from "@react-three/drei";
import * as THREE from "three";

const skills = [
  {
    name: "React",
    color: "#61dafb",
    icon: "/icons/react.svg",
  },
  {
    name: "Three.js",
    color: "#ffffff",
    icon: "/icons/threejs.webp",
  },
  {
    name: "TypeScript",
    color: "#3178c6",
    icon: "/icons/typescript.svg",
  },
  {
    name: "JavaScript",
    color: "#f7df1e",
    icon: "/icons/javascript.svg",
  },
  {
    name: "Node.js",
    color: "#68a063",
    icon: "/icons/nodejs.svg",
  },
  {
    name: "Angular",
    color: "#f89820",
    icon: "/icons/angular.svg",
  },
  {
    name: "HTML5",
    color: "#e34f26",
    icon: "/icons/html.svg",
  },
  {
    name: "CSS3",
    color: "#1572b6",
    icon: "/icons/css.svg",
  },
  {
    name: "Astro",
    color: "#ff5500",
    icon: "/icons/astro.svg",
  },
  {
    name: "Python",
    color: "#ff5500",
    icon: "/icons/python.svg",
  },
];

function SkillSphere({ name, color, icon, index, total }) {
  const group = useRef();
  const sphere = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const angle = (index / total) * Math.PI * 2 + t * 0.3;
    const radius = 2.8;
    if (group.current) {
      group.current.position.x = Math.cos(angle) * radius;
      group.current.position.y = Math.sin(angle * 0.7) * 1.2;
      group.current.position.z = Math.sin(angle) * radius;
      // Intentionally NOT rotating the group around Y so +Z always points toward camera
    }

    if (sphere.current) {
      const targetScale = hovered ? 1.3 : 1;
      sphere.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1,
      );
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.5} floatIntensity={0.5}>
        <mesh
          ref={sphere}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          {/* HTML logo floating just outside the sphere surface so it isn't self-occluded */}
          <Html
            position={[0, 0, 0.26]}
            transform
            sprite
            center
            occlude="blending"
          >
            <div
              onPointerEnter={() => setHovered(true)}
              onPointerLeave={() => setHovered(false)}
              style={{
                width: 32,
                height: 32,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "auto",
                cursor: "pointer",
              }}
            >
              <img
                src={icon}
                alt={name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
                }}
              />
            </div>
            {/* The restored HTML tooltip */}
            {hovered && (
              <div
                style={{
                  position: "absolute",
                  top: -40,
                  left: "50%",
                  transform: "translateX(-50%)",
                  color: "white",
                  fontSize: 14,
                  fontWeight: 600,
                  textShadow: "0 2px 8px rgba(0,0,0,0.9)",
                  whiteSpace: "nowrap",
                  background: "rgba(0,0,0,0.6)",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  border: `1px solid ${color}80`,
                }}
              >
                {name}
              </div>
            )}
          </Html>
        </mesh>
      </Float>
    </group>
  );
}

function CenterOrb() {
  const mesh = useRef();
  // useFrame(({ clock }) => {
  //   if (mesh.current) {
  //     mesh.current.rotation.y = clock.getElapsedTime() * 0.5;
  //     mesh.current.rotation.x = clock.getElapsedTime() * 0.2;
  //   }
  // });
  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[0.8, 2]} />
      <meshStandardMaterial
        color="#1a1a4e"
        emissive="#000000ff"
        emissiveIntensity={0.3}
        roughness={0}
        metalness={1}
      />
      <Html position={[0, 0, 0.26]} transform sprite center occlude="blending">
        <div
          style={{
            width: 50,
            height: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "auto",
          }}
        >
          <img
            src={"/icons/code.svg"}
            alt={"code"}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      </Html>
    </mesh>
  );
}

function OrbitLine() {
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * 2.8, 0, Math.sin(a) * 2.8));
    }
    return pts;
  }, []);
  const geometry = useMemo(
    () => new THREE.BufferGeometry().setFromPoints(points),
    [points],
  );

  return (
    <line>
      <bufferGeometry {...geometry} />
      <lineBasicMaterial color="#4f8ef7" transparent opacity={0.15} />
    </line>
  );
}

// Just the 3D content — no Canvas wrapper
export default function AboutSceneContent() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 5, 5]} intensity={2} color="#4f8ef7" />
      <pointLight position={[0, -5, -5]} intensity={1} color="#9b59b6" />
      {/* <CenterOrb />
      <OrbitLine /> */}
      {skills.map((skill, i) => (
        <SkillSphere
          key={skill.name}
          name={skill.name}
          color={skill.color}
          icon={skill.icon}
          index={i}
          total={skills.length}
        />
      ))}
    </>
  );
}
