"use client";

import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { ScreenKey } from "@/data/i18n";

const SCREEN_TEXTURES: Record<"dashboard" | "students" | "mobile", string> = {
  dashboard: "/images/projects/school-dashboard.webp",
  students: "/images/projects/school-students.webp",
  mobile: "/images/projects/school-mobile.webp",
};

function createRadialGlowTexture(
  innerColor: string,
  midColor: string,
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0, innerColor);
    grad.addColorStop(0.45, midColor);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFallbackTexture(
  label: string,
  isDark: boolean,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = isDark ? "#111114" : "#f1f5f9";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = isDark ? "#22d3ee" : "#0284c7";
    ctx.fillRect(28, 28, 120, 14);
    ctx.fillStyle = isDark ? "#27272a" : "#cbd5e1";
    ctx.fillRect(28, 64, 456, 220);
    ctx.fillStyle = isDark ? "#f4f4f5" : "#0f172a";
    ctx.font = "600 22px sans-serif";
    ctx.fillText(label, 48, 178);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

interface DeviceMockup3DProps {
  activeScreen: ScreenKey;
  isDark: boolean;
  motionPaused?: boolean;
  pointerRef: React.RefObject<{ x: number; y: number }>;
}

export function DeviceMockup3D({
  activeScreen,
  isDark,
  motionPaused = false,
  pointerRef,
}: DeviceMockup3DProps) {
  const rigRef = useRef<THREE.Group>(null);
  const monitorRef = useRef<THREE.Group>(null);
  const phoneRef = useRef<THREE.Group>(null);

  const [textures, setTextures] = useState<{
    dashboard: THREE.Texture | null;
    students: THREE.Texture | null;
    mobile: THREE.Texture | null;
  }>({
    dashboard: null,
    students: null,
    mobile: null,
  });

  const [glowTextures, setGlowTextures] = useState<{
    gold: THREE.CanvasTexture;
    cyan: THREE.CanvasTexture;
    teal: THREE.CanvasTexture;
  } | null>(null);

  useEffect(() => {
    const created = {
      gold: createRadialGlowTexture(
        "rgba(245,158,11,0.38)",
        "rgba(252,211,77,0.14)",
      ),
      cyan: createRadialGlowTexture(
        "rgba(34,211,238,0.4)",
        "rgba(13,148,136,0.16)",
      ),
      teal: createRadialGlowTexture(
        "rgba(45,212,191,0.36)",
        "rgba(16,185,129,0.12)",
      ),
    };
    setGlowTextures(created);

    return () => {
      created.gold.dispose();
      created.cyan.dispose();
      created.teal.dispose();
    };
  }, []);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    const created: THREE.Texture[] = [];

    const loadOne = (
      key: keyof typeof SCREEN_TEXTURES,
      fallbackLabel: string,
    ): Promise<THREE.Texture> =>
      new Promise((resolve) => {
        loader.load(
          SCREEN_TEXTURES[key],
          (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = 4;
            created.push(tex);
            resolve(tex);
          },
          undefined,
          () => {
            const fb = createFallbackTexture(fallbackLabel, isDark);
            created.push(fb);
            resolve(fb);
          },
        );
      });

    Promise.all([
      loadOne("dashboard", "Dashboard"),
      loadOne("students", "Data Siswa"),
      loadOne("mobile", "Mobile"),
    ]).then(([dashboard, students, mobile]) => {
      if (!active) {
        for (const tex of created) tex.dispose();
        return;
      }
      setTextures({ dashboard, students, mobile });
    });

    return () => {
      active = false;
      for (const tex of created) tex.dispose();
    };
  }, [isDark]);

  const materials = useMemo(() => {
    if (isDark) {
      return {
        chassis: "#1a1e29",
        stand: "#232836",
        bezel: "#050608",
        metalness: 0.55,
        roughness: 0.3,
        rimColor: "#22d3ee",
        rimSecondary: "#2dd4bf",
      };
    }
    return {
      chassis: "#cbd5e1",
      stand: "#94a3b8",
      bezel: "#1e293b",
      metalness: 0.45,
      roughness: 0.32,
      rimColor: "#0284c7",
      rimSecondary: "#0d9488",
    };
  }, [isDark]);

  const monitorTexture =
    activeScreen === "students" ? textures.students : textures.dashboard;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const px = pointerRef.current?.x ?? 0;
    const py = pointerRef.current?.y ?? 0;
    const mobileFocus = activeScreen === "mobile";

    // Smooth camera spring focus on active device
    const targetCamX = mobileFocus ? 0.72 : 0.28;
    const targetCamY = mobileFocus ? 0.12 : 0.34;
    const targetCamZ = mobileFocus ? 4.85 : 5.35;
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetCamX,
      dt * 3.5,
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetCamY,
      dt * 3.5,
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetCamZ,
      dt * 3.5,
    );
    state.camera.lookAt(mobileFocus ? 0.45 : 0.12, 0.04, 0);

    if (rigRef.current) {
      const targetRotY = px * 0.24 - 0.12;
      const targetRotX = -py * 0.13 + 0.04;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        dt * 4.5,
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        dt * 4.5,
      );
    }

    if (monitorRef.current && phoneRef.current) {
      monitorRef.current.position.z = THREE.MathUtils.lerp(
        monitorRef.current.position.z,
        mobileFocus ? -0.45 : 0,
        dt * 5,
      );
      monitorRef.current.position.x = THREE.MathUtils.lerp(
        monitorRef.current.position.x,
        mobileFocus ? -0.42 : -0.22,
        dt * 5,
      );
      phoneRef.current.position.z = THREE.MathUtils.lerp(
        phoneRef.current.position.z,
        mobileFocus ? 1.15 : 0.72,
        dt * 5,
      );
      phoneRef.current.position.x = THREE.MathUtils.lerp(
        phoneRef.current.position.x,
        mobileFocus ? 0.95 : 1.72,
        dt * 5,
      );
      phoneRef.current.rotation.y = THREE.MathUtils.lerp(
        phoneRef.current.rotation.y,
        mobileFocus ? -0.06 : -0.32,
        dt * 5,
      );
      const targetPhoneScale = mobileFocus ? 1.14 : 1.0;
      phoneRef.current.scale.setScalar(
        THREE.MathUtils.lerp(
          phoneRef.current.scale.x,
          targetPhoneScale,
          dt * 5,
        ),
      );
    }
  });

  return (
    <>
      <Float
        speed={motionPaused ? 0 : 1.5}
        rotationIntensity={motionPaused ? 0 : 0.08}
        floatIntensity={motionPaused ? 0 : 0.22}
      >
        <group ref={rigRef} position={[0, 0.08, 0]}>
          {/* Soft feathered radial backlight halos (zero hard rectangular edges) */}
          {isDark && glowTextures ? (
            <group position={[-0.1, 0.18, -0.78]}>
              <mesh position={[-1.05, 0.45, 0]}>
                <planeGeometry args={[5.2, 4.2]} />
                <meshBasicMaterial
                  map={glowTextures.gold}
                  transparent
                  depthWrite={false}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
              <mesh position={[0.15, 0.1, -0.05]}>
                <planeGeometry args={[6.4, 4.8]} />
                <meshBasicMaterial
                  map={glowTextures.cyan}
                  transparent
                  depthWrite={false}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
              <mesh position={[1.7, -0.35, -0.08]}>
                <planeGeometry args={[4.4, 4.4]} />
                <meshBasicMaterial
                  map={glowTextures.teal}
                  transparent
                  depthWrite={false}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>
            </group>
          ) : null}

          {/* Desktop Monitor */}
          <group ref={monitorRef} position={[-0.22, 0.28, 0]}>
            {/* Aluminum/Obsidian frame */}
            <RoundedBox
              args={[3.55, 2.26, 0.14]}
              radius={0.08}
              smoothness={4}
              castShadow={!isDark}
              receiveShadow
            >
              <meshStandardMaterial
                color={materials.chassis}
                metalness={materials.metalness}
                roughness={materials.roughness}
              />
            </RoundedBox>
            {/* Dark display bezel */}
            <mesh position={[0, 0, 0.072]}>
              <planeGeometry args={[3.42, 2.14]} />
              <meshStandardMaterial color={materials.bezel} roughness={0.6} />
            </mesh>
            {/* Active display screen */}
            <mesh position={[0, 0, 0.076]}>
              <planeGeometry args={[3.26, 2.02]} />
              {monitorTexture ? (
                <meshBasicMaterial map={monitorTexture} toneMapped={false} />
              ) : (
                <meshStandardMaterial color={isDark ? "#18181b" : "#e2e8f0"} />
              )}
            </mesh>
            {/* Champagne-gold lower metallic accent strip in Dark Mode */}
            {isDark ? (
              <mesh position={[0, -1.07, 0.078]}>
                <planeGeometry args={[2.1, 0.022]} />
                <meshStandardMaterial
                  color="#f59e0b"
                  emissive="#f59e0b"
                  emissiveIntensity={0.6}
                  metalness={0.92}
                  roughness={0.2}
                />
              </mesh>
            ) : null}
            {/* Monitor neck & base */}
            <mesh position={[0, -1.36, -0.04]}>
              <boxGeometry args={[0.38, 0.56, 0.09]} />
              <meshStandardMaterial
                color={materials.stand}
                metalness={materials.metalness}
                roughness={materials.roughness}
              />
            </mesh>
            <RoundedBox
              args={[1.28, 0.08, 0.72]}
              radius={0.03}
              smoothness={3}
              position={[0, -1.64, 0.06]}
            >
              <meshStandardMaterial
                color={materials.chassis}
                metalness={materials.metalness}
                roughness={materials.roughness}
              />
            </RoundedBox>
          </group>

          {/* Android Phone */}
          <group
            ref={phoneRef}
            position={[1.72, -0.26, 0.72]}
            rotation={[0, -0.32, 0]}
          >
            <RoundedBox args={[0.98, 2.02, 0.09]} radius={0.09} smoothness={4}>
              <meshStandardMaterial
                color={materials.chassis}
                metalness={materials.metalness}
                roughness={materials.roughness}
              />
            </RoundedBox>
            <mesh position={[0, 0, 0.047]}>
              <planeGeometry args={[0.88, 1.9]} />
              <meshStandardMaterial color={materials.bezel} roughness={0.55} />
            </mesh>
            {/* Speaker pill */}
            <mesh position={[0, 0.89, 0.05]}>
              <planeGeometry args={[0.24, 0.03]} />
              <meshBasicMaterial color={isDark ? "#27272a" : "#334155"} />
            </mesh>
            {/* Phone display screen */}
            <mesh position={[0, -0.01, 0.051]}>
              <planeGeometry args={[0.84, 1.76]} />
              {textures.mobile ? (
                <meshBasicMaterial map={textures.mobile} toneMapped={false} />
              ) : (
                <meshStandardMaterial color={isDark ? "#18181b" : "#e2e8f0"} />
              )}
            </mesh>
          </group>
        </group>
      </Float>

      <ContactShadows
        position={[0.1, -1.66, 0]}
        opacity={isDark ? 0.45 : 0.28}
        scale={8.5}
        blur={2.4}
        far={3.8}
        color={isDark ? "#000000" : "#334155"}
      />
    </>
  );
}
