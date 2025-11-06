import React, { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useNavigate } from "react-router-dom";

function StarField({ speed, brightness, count = 7000, starSize = 0.03 }) {
  const ref = useRef();
  const depth = 80;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 100;
      const y = (Math.random() - 0.5) * 80;
      const z = -Math.random() * depth;
      arr.set([x, y, z], i * 3);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position;
    const array = pos.array;
    for (let i = 2; i < array.length; i += 3) {
      array[i] += delta * speed;
      if (array[i] > 5) array[i] = -depth;
    }
    pos.needsUpdate = true;
  });

  return (
    <Points ref={ref} positions={positions}>
      <PointMaterial
        transparent
        color={`hsl(180, 100%, ${brightness}%)`}
        size={starSize}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

export default function Background3D({
  isAccelerating,
  onFlashStart,
  brightnessMultiplier = 1,
  starSize = 0.03,
  starDensity = 7000
}) {
  const [speed, setSpeed] = useState(0.3);
  const [brightness, setBrightness] = useState(70);
  const [flash, setFlash] = useState(false);
  const navigate = useNavigate();

  // Accelerating logic stays the same ...

  return (
    <div className="absolute inset-0 w-full h-full z-0">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 80 }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <color attach="background" args={["#000000"]} />
        <fog attach="fog" args={["#000000", 5, 90]} />
        <StarField
          speed={speed}
          brightness={brightness * brightnessMultiplier}
          count={starDensity}
          starSize={starSize}
        />
      </Canvas>

      <div
        className={`absolute inset-0 bg-white transition-opacity duration-700 ${
          flash ? "opacity-100" : "opacity-0"
        }`}
        style={{ pointerEvents: "none", zIndex: 50 }}
      />
    </div>
  );
}