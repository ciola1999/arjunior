"use client";

import {
  Environment,
  Lightformer,
  PerformanceMonitor,
  Sparkles,
} from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useState } from "react";
import type { ScreenKey } from "@/data/i18n";
import { DeviceMockup3D } from "./DeviceMockup3D";

interface Scene3DProps {
  activeScreen: ScreenKey;
  isDark: boolean;
  isActive: boolean;
  isMobile: boolean;
  motionPaused?: boolean;
  pointerRef: React.RefObject<{ x: number; y: number }>;
  onDegrade: () => void;
}

function ContextGuard({ onLost }: { onLost: () => void }) {
  const { gl } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;
    const handleLost = (event: Event) => {
      event.preventDefault();
      onLost();
    };
    canvas.addEventListener("webglcontextlost", handleLost);

    return () => {
      canvas.removeEventListener("webglcontextlost", handleLost);
    };
  }, [gl, onLost]);

  useEffect(() => {
    return () => {
      gl.dispose();
    };
  }, [gl]);

  return null;
}

export default function Scene3D({
  activeScreen,
  isDark,
  isActive,
  isMobile,
  motionPaused = false,
  pointerRef,
  onDegrade,
}: Scene3DProps) {
  const [dpr, setDpr] = useState<number>(isMobile ? 1 : 1.5);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0.35, 0.35, 5.5], fov: 38, near: 0.1, far: 40 }}
      frameloop={isActive ? "always" : "demand"}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: isMobile ? "default" : "high-performance",
      }}
      className="h-full w-full"
    >
      <ContextGuard onLost={onDegrade} />
      <PerformanceMonitor onDecline={() => setDpr(1)} onFallback={onDegrade} />

      <ambientLight intensity={isDark ? 0.55 : 0.85} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={isDark ? 1.15 : 1.35}
        color={isDark ? "#e0f2fe" : "#ffffff"}
      />
      <directionalLight
        position={[-4, 2, -3]}
        intensity={isDark ? 1.5 : 0.55}
        color={isDark ? "#22d3ee" : "#bae6fd"}
      />
      {isDark ? (
        <>
          <pointLight
            position={[1.8, -0.5, -1.8]}
            intensity={2.4}
            distance={7}
            color="#2dd4bf"
          />
          <pointLight
            position={[-2.2, 1.8, 1.4]}
            intensity={1.7}
            distance={8}
            color="#f59e0b"
          />
        </>
      ) : null}

      <Environment resolution={128} frames={1}>
        <Lightformer
          intensity={isDark ? 1.2 : 1.6}
          position={[0, 4, 4]}
          scale={[8, 4, 1]}
          color={isDark ? "#cffafe" : "#ffffff"}
        />
        <Lightformer
          intensity={isDark ? 1.6 : 0.8}
          position={[-5, 1, -2]}
          scale={[4, 4, 1]}
          color={isDark ? "#22d3ee" : "#e2e8f0"}
        />
        {isDark ? (
          <Lightformer
            intensity={1.25}
            position={[4, 2.5, 2]}
            scale={[4, 3, 1]}
            color="#f59e0b"
          />
        ) : null}
      </Environment>

      <DeviceMockup3D
        activeScreen={activeScreen}
        isDark={isDark}
        motionPaused={motionPaused}
        pointerRef={pointerRef}
      />

      {isDark ? (
        <>
          <Sparkles
            count={26}
            scale={[6.5, 4.0, 3.0]}
            size={1.55}
            speed={motionPaused ? 0 : 0.22}
            opacity={0.45}
            color="#fcd34d"
          />
          <Sparkles
            count={14}
            scale={[6.0, 3.5, 2.5]}
            size={1.25}
            speed={motionPaused ? 0 : 0.18}
            opacity={0.35}
            color="#22d3ee"
          />
        </>
      ) : null}
    </Canvas>
  );
}
