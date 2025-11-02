"use client";
import { Suspense, useEffect } from "react";
import dynamic from "next/dynamic";
import { Sidebar } from "@/components/components/UI/Sidebar";
import { usePlanStore } from "@/lib/store";

const Canvas3D = dynamic(() => import("@/components/Canvas3D"), { ssr: false });

export default function Page() {
  const load = usePlanStore((s) => s.loadFromLocalStorage);
  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="container">
      <div className="sidebar">
        <Sidebar />
      </div>
      <div className="main">
        <Suspense fallback={<div style={{ padding: 16 }}>L?dt 3D Ansicht?</div>}>
          <Canvas3D />
        </Suspense>
      </div>
    </div>
  );
}
