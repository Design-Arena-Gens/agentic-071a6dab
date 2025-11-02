"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Grid, Environment, ContactShadows } from "@react-three/drei";
import { usePlanStore } from "@/lib/store";
import { RoomMesh } from "@/components/RoomMesh";

export default function Canvas3D() {
  const rooms = usePlanStore((s) => s.rooms);
  const showGrid = usePlanStore((s) => s.settings.showGrid);

  return (
    <Canvas camera={{ position: [6, 6, 6], fov: 50 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[6, 8, 6]} intensity={0.8} castShadow />
      {showGrid && <Grid args={[100, 100]} position={[0, -0.001, 0]} cellColor="#cbd5e1" sectionColor="#94a3b8" />}
      <Environment preset="city" />

      {rooms.map((r) => (
        <RoomMesh key={r.id} room={r} />
      ))}

      <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={50} blur={1.6} far={10} />
      <OrbitControls makeDefault enablePan enableZoom enableRotate />
    </Canvas>
  );
}
