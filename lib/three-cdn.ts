export interface ThreeUniform<T> {
  type: string;
  value: T;
}

export interface ThreeVector2 {
  x: number;
  y: number;
}

export interface ThreeDisposable {
  dispose: () => void;
}

export interface ThreeRenderer {
  domElement: HTMLCanvasElement;
  setPixelRatio: (value: number) => void;
  setSize: (width: number, height: number) => void;
  render: (scene: object, camera: object) => void;
  dispose: () => void;
}

export interface ThreeCdnNamespace {
  Camera: new () => { position: { z: number } };
  Scene: new () => { add: (obj: object) => void };
  PlaneBufferGeometry: new (width: number, height: number) => ThreeDisposable;
  Vector2: new () => ThreeVector2;
  ShaderMaterial: new (params: {
    uniforms: Record<string, ThreeUniform<unknown>>;
    vertexShader: string;
    fragmentShader: string;
  }) => ThreeDisposable;
  Mesh: new (geometry: object, material: object) => object;
  WebGLRenderer: new (params?: {
    antialias?: boolean;
    alpha?: boolean;
  }) => ThreeRenderer;
}

declare global {
  interface Window {
    THREE?: ThreeCdnNamespace;
  }
}

const THREE_CDN_SRC =
  "https://cdnjs.cloudflare.com/ajax/libs/three.js/89/three.min.js";

/**
 * Loads Three.js r89 from CDN once and invokes `onReady` while active.
 * Returns a cleanup function that cancels invocation after unmount.
 */
export function loadThreeCdn(
  onReady: (three: ThreeCdnNamespace) => void,
): () => void {
  let active = true;

  if (window.THREE) {
    onReady(window.THREE);
    return () => {
      active = false;
    };
  }

  const handleLoad = () => {
    if (active && window.THREE) {
      onReady(window.THREE);
    }
  };

  let script = document.querySelector<HTMLScriptElement>(
    `script[src="${THREE_CDN_SRC}"]`,
  );

  if (script) {
    script.addEventListener("load", handleLoad);
  } else {
    script = document.createElement("script");
    script.src = THREE_CDN_SRC;
    script.addEventListener("load", handleLoad);
    document.head.appendChild(script);
  }

  return () => {
    active = false;
    script?.removeEventListener("load", handleLoad);
  };
}
