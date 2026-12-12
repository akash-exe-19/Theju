import React, { Component, Suspense, useEffect, useState } from "react";
import { useGLTF } from "@react-three/drei";
import FallbackCouple from "./FallbackCouple";

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function GLBCouple({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} position={[0, 0, 0]} />;
}

export default function CoupleModel({ scrollRef }) {
  const [hasCustomGlb, setHasCustomGlb] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${import.meta.env.BASE_URL}models/couple.glb`, { method: "HEAD" })
      .then((res) => {
        const contentType = res.headers.get("content-type") || "";
        if (active && res.ok && !contentType.includes("text/html")) {
          setHasCustomGlb(true);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const fallback = <FallbackCouple scrollRef={scrollRef} />;

  if (!hasCustomGlb) {
    return fallback;
  }

  return (
    <ModelErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <GLBCouple url={`${import.meta.env.BASE_URL}models/couple.glb`} />
      </Suspense>
    </ModelErrorBoundary>
  );
}
