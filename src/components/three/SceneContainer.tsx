"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { useTheme } from "@/contexts/ThemeContext";

const MeshGradient = dynamic(() => import("./MeshGradient"), { ssr: false });
const ThreeNetwork = dynamic(() => import("./ThreeNetwork"), { ssr: false });

export default function SceneContainer() {
  const { theme } = useTheme();
  const pathname = usePathname();
  const isDark = theme === "dark";
  const isHome = pathname === "/";
  const [isTabActive, setIsTabActive] = useState(true);
  // 화면 크기를 확인하기 전(null)에는 그리지 않아, 휴대폰에서 3D가 잠깐 켜졌다 꺼지지 않게 합니다.
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const onVisibility = () => setIsTabActive(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    const mq = window.matchMedia("(max-width: 767px)");
    const onResize = () => setIsMobile(mq.matches);
    onResize();
    mq.addEventListener("change", onResize);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      mq.removeEventListener("change", onResize);
    };
  }, []);

  if (!isDark) return null;
  if (isMobile !== false) return null;

  const paused = !isTabActive;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: 0 }}
    >
      <ThreeNetwork paused={paused} showHomepageAccent={isHome} />
      <MeshGradient paused={paused} />
    </div>
  );
}
