import React, { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useNavigate } from "react-router-dom";

function StarField({ speed, brightness }) {
  const ref = useRef();
  const count = 8000;
  const depth = 100;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 140;
      const y = (Math.random() - 0.5) * 100;
      const z = -Math.random() * depth;
      arr.set([x, y, z], i * 3);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position;
    const arr = pos.array;
    for (let i = 2; i < arr.length; i += 3) {
      arr[i] += delta * speed;
      if (arr[i] > 5) arr[i] = -depth;
    }
    pos.needsUpdate = true;
  });

  return (
    <Points ref={ref} positions={positions}>
      <PointMaterial
        transparent
        color={`hsl(200, 100%, ${brightness}%)`}
        size={0.09}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

export default function Background3D({ isAccelerating, onFlashStart }) {
  const [speed, setSpeed] = useState(0.3);
  const [brightness, setBrightness] = useState(65);
  const [flash, setFlash] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let frame;
    if (isAccelerating) {
      let current = 0.3;
      let light = 70;

      const accelerate = () => {
        current += (6 - current) * 0.04;
        light += (220 - light) * 0.035;
        setSpeed(current);
        setBrightness(light);
        frame = requestAnimationFrame(accelerate);
      };
      accelerate();

      const timeout = setTimeout(() => {
        cancelAnimationFrame(frame);
        setFlash(true);
        if (onFlashStart) onFlashStart(true);
        setTimeout(() => navigate("/experience"), 1500);
      }, 3000);

      return () => {
        cancelAnimationFrame(frame);
        clearTimeout(timeout);
      };
    }
  }, [isAccelerating, navigate, onFlashStart]);

  return (
    <div className="absolute inset-0 w-full h-full z-0">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 80 }}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <color attach="background" args={["#000"]} />
        <fog attach="fog" args={["#000", 5, 120]} />
        <StarField speed={speed} brightness={brightness} />
        <ambientLight intensity={0.25} />
        <pointLight position={[0, 0, 3]} intensity={1.5} color="#00ffff" />
      </Canvas>

      {/* Flash transition */}
      <div
        className={`absolute inset-0 bg-white transition-opacity duration-700 ${
          flash ? "opacity-100" : "opacity-0"
        }`}
        style={{ pointerEvents: "none", zIndex: 50 }}
      />
    </div>
  );
}
