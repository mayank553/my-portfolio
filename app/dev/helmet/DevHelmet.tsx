"use client";

import { useRef } from "react";
import HelmetScene from "@/components/three/HelmetScene";

export default function DevHelmet() {
  const scroll = useRef(0);
  return (
    <>
      <style>{`html,body{background:transparent!important} header,footer,body::before{display:none!important}`}</style>
      <div id="helmet-capture" style={{ width: 640, height: 640, margin: "40px" }}>
        <HelmetScene active scroll={scroll} signal="#FF4A22" still />
      </div>
    </>
  );
}
