"use client";

import { useEffect, useRef } from "react";
import {
  loadThreeCdn,
  type ThreeCdnNamespace,
  type ThreeDisposable,
  type ThreeRenderer,
  type ThreeUniform,
  type ThreeVector2,
} from "@/lib/three-cdn";

interface ShaderLinesSceneState {
  camera: { position: { z: number } } | null;
  scene: { add: (obj: object) => void } | null;
  renderer: ThreeRenderer | null;
  geometry: ThreeDisposable | null;
  material: ThreeDisposable | null;
  uniforms: {
    time: ThreeUniform<number>;
    resolution: ThreeUniform<ThreeVector2>;
  } | null;
  animationId: number | null;
  onWindowResize: (() => void) | null;
  disposeListeners: (() => void) | null;
}

export function ShaderAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<ShaderLinesSceneState>({
    camera: null,
    scene: null,
    renderer: null,
    geometry: null,
    material: null,
    uniforms: null,
    animationId: null,
    onWindowResize: null,
    disposeListeners: null,
  });

  useEffect(() => {
    let isMounted = true;
    const containerEl = containerRef.current;

    const initThreeJS = (THREE: ThreeCdnNamespace) => {
      if (!containerRef.current || !isMounted) return;

      const container = containerRef.current;

      // Clear any existing content
      container.innerHTML = "";

      // Initialize camera
      const camera = new THREE.Camera();
      camera.position.z = 1;

      // Initialize scene
      const scene = new THREE.Scene();

      // Create geometry
      const geometry = new THREE.PlaneBufferGeometry(2, 2);

      // Define uniforms
      const uniforms = {
        time: { type: "f", value: 1.0 },
        resolution: { type: "v2", value: new THREE.Vector2() },
      };

      // Vertex shader
      const vertexShader = `
        void main() {
          gl_Position = vec4( position, 1.0 );
        }
      `;

      // Fragment shader
      const fragmentShader = `
        #define TWO_PI 6.2831853072
        #define PI 3.14159265359

        precision highp float;
        uniform vec2 resolution;
        uniform float time;
          
        float random (in float x) {
            return fract(sin(x)*1e4);
        }
        float random (vec2 st) {
            return fract(sin(dot(st.xy,
                                 vec2(12.9898,78.233)))*
                43758.5453123);
        }
        
        varying vec2 vUv;

        void main(void) {
          vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
          
          vec2 fMosaicScal = vec2(4.0, 2.0);
          vec2 vScreenSize = vec2(256,256);
          uv.x = floor(uv.x * vScreenSize.x / fMosaicScal.x) / (vScreenSize.x / fMosaicScal.x);
          uv.y = floor(uv.y * vScreenSize.y / fMosaicScal.y) / (vScreenSize.y / fMosaicScal.y);       
            
          float t = time*0.06+random(uv.x)*0.4;
          float lineWidth = 0.0008;

          vec3 color = vec3(0.0);
          for(int j = 0; j < 3; j++){
            for(int i=0; i < 5; i++){
              color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*1.0 - length(uv));        
            }
          }

          gl_FragColor = vec4(color[2],color[1],color[0],1.0);
        }
      `;

      // Create material
      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader,
        fragmentShader,
      });

      // Create mesh and add to scene
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      // Initialize renderer
      const renderer = new THREE.WebGLRenderer();
      renderer.setPixelRatio(window.devicePixelRatio || 1);
      container.appendChild(renderer.domElement);

      const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

      // Handle resize
      const onWindowResize = () => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        renderer.setSize(rect.width, rect.height);
        uniforms.resolution.value.x = renderer.domElement.width;
        uniforms.resolution.value.y = renderer.domElement.height;
        if (motionQuery.matches) {
          renderer.render(scene, camera);
        }
      };

      onWindowResize();
      window.addEventListener("resize", onWindowResize, false);

      // Animation loop (paused when user prefers reduced motion)
      const animate = () => {
        if (!isMounted || motionQuery.matches) return;
        sceneRef.current.animationId = requestAnimationFrame(animate);
        uniforms.time.value += 0.05;
        renderer.render(scene, camera);
      };

      const onMotionChange = () => {
        if (motionQuery.matches) {
          if (sceneRef.current.animationId) {
            cancelAnimationFrame(sceneRef.current.animationId);
            sceneRef.current.animationId = null;
          }
          renderer.render(scene, camera);
        } else if (!sceneRef.current.animationId) {
          animate();
        }
      };

      motionQuery.addEventListener("change", onMotionChange);

      // Store references
      sceneRef.current = {
        camera,
        scene,
        renderer,
        geometry,
        material,
        uniforms,
        animationId: null,
        onWindowResize,
        disposeListeners: () => {
          motionQuery.removeEventListener("change", onMotionChange);
        },
      };

      if (motionQuery.matches) {
        renderer.render(scene, camera);
      } else {
        animate();
      }
    };

    const cancelLoad = loadThreeCdn((three) => {
      initThreeJS(three);
    });

    return () => {
      isMounted = false;
      cancelLoad();
      const currentScene = sceneRef.current;
      if (currentScene.animationId) {
        cancelAnimationFrame(currentScene.animationId);
      }
      if (currentScene.onWindowResize) {
        window.removeEventListener("resize", currentScene.onWindowResize);
      }
      if (currentScene.disposeListeners) {
        currentScene.disposeListeners();
      }
      if (currentScene.renderer) {
        currentScene.renderer.dispose();
        const canvas = containerEl?.querySelector("canvas");
        if (canvas && canvas.parentNode) {
          canvas.parentNode.removeChild(canvas);
        }
      }
      currentScene.geometry?.dispose();
      currentScene.material?.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-full h-full absolute"
    />
  );
}
