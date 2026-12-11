"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const LIQUID_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// Shader GLSL de seda líquida creme/pólen com reflexos especulares dourados (estilo crz.studio)
const LIQUID_FRAGMENT_SHADER = `
  precision highp float;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.92;
      a *= 0.5;
    }
    return v;
  }

  float heightField(vec2 uv, float t, vec2 mouseUv) {
    vec2 p = uv * 2.1;
    float dist = length(uv - mouseUv);
    float ripple = sin(dist * 12.0 - t * 2.6) * exp(-dist * 3.5) * 0.14;

    vec2 q = vec2(
      fbm(p + vec2(t * 0.14, t * 0.09)),
      fbm(p + vec2(-t * 0.11, 2.4 + t * 0.08))
    );
    vec2 r = vec2(
      fbm(p + 1.8 * q + vec2(1.7, 9.2) + t * 0.07),
      fbm(p + 1.8 * q + vec2(8.3, 2.8) - t * 0.06)
    );
    return fbm(p + 1.55 * r) + ripple;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect + 0.5;
    vec2 mouseUv = (uMouse - 0.5) * aspect + 0.5;
    float t = uTime * 0.75 + uScroll * 1.4;

    float eps = 0.008;
    float hC = heightField(uv, t, mouseUv);
    float hX = heightField(uv + vec2(eps, 0.0), t, mouseUv);
    float hY = heightField(uv + vec2(0.0, eps), t, mouseUv);

    vec3 normal = normalize(vec3((hC - hX) * 4.2, (hC - hY) * 4.2, 1.0));
    vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));

    vec3 light1 = normalize(vec3(0.55, 0.65, 0.85));
    vec3 light2 = normalize(vec3(-0.65, -0.35, 0.7));

    float diff1 = max(dot(normal, light1), 0.0);
    float spec1 = pow(max(dot(normal, normalize(light1 + viewDir)), 0.0), 36.0);
    float spec2 = pow(max(dot(normal, normalize(light2 + viewDir)), 0.0), 22.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.5);

    vec3 creamBase = vec3(0.988, 0.980, 0.961);   // #FCFAF5
    vec3 warmSilk  = vec3(0.905, 0.855, 0.775);   // #E7DAC6
    vec3 shadowSilk = vec3(0.790, 0.725, 0.630);  // #C9B9A1
    vec3 ipeGold   = vec3(0.961, 0.718, 0.094);   // #F5B718
    vec3 pearlWhite = vec3(1.000, 0.996, 0.988);

    vec3 col = mix(shadowSilk, warmSilk, smoothstep(0.24, 0.76, hC));
    col = mix(col, creamBase, diff1 * 0.72);
    col += pearlWhite * spec1 * 0.48;
    col += ipeGold * spec2 * 0.28;
    col += ipeGold * fresnel * 0.18;

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

/**
 * Cria geometria 3D curvada de pétala de ipê-amarelo com forma assimétrica de gota/colher.
 */
function createCurvedPetalGeometry(): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(0.18, 0.26, 6, 8);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // Normalizado: u in [-1, 1], v in [0, 1] da base à ponta
    const u = x / 0.09;
    const v = (y + 0.13) / 0.26;

    // Silhueta botânica: base estreita, lóbulo superior mais largo e ponta arredondada
    const widthProfile = Math.sin(Math.pow(v, 0.68) * Math.PI);
    const curvedX = x * (0.25 + widthProfile * 1.15) + Math.sin(v * Math.PI) * 0.015;
    // Curvatura côncava 3D para refletir luz direcional
    const cupZ =
      Math.cos(u * Math.PI * 0.5) * 0.036 * Math.sin(v * Math.PI) -
      (v - 0.5) * (v - 0.5) * 0.045;

    pos.setXYZ(i, curvedX, y, cupZ);
  }

  geo.computeVertexNormals();
  return geo;
}

type PetalInstance = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  vrz: number;
  scale: number;
  swayPhase: number;
  swaySpeed: number;
};

/**
 * Cena Three.js unificada:
 * 1) Shader GLSL de seda líquida creme/ouro ao fundo
 * 2) Pétalas 3D reais em InstancedMesh com curvatura, iluminação e paralaxe de câmera
 */
export function ThreeHeroScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const content = document.querySelector("[data-beta-content]");

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: false,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      // O fundo CSS permanece visível quando WebGL não está disponível.
      return;
    }
    renderer.autoClear = false;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Cena 1: Fundo líquido GLSL
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uMouse: { value: new THREE.Vector2(0.65, 0.5) },
      uScroll: { value: 0 },
    };
    const bgGeo = new THREE.PlaneGeometry(2, 2);
    const bgMat = new THREE.ShaderMaterial({
      vertexShader: LIQUID_VERTEX_SHADER,
      fragmentShader: LIQUID_FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });
    bgScene.add(new THREE.Mesh(bgGeo, bgMat));

    // Cena 2: Pétalas 3D reais via InstancedMesh
    const petalScene = new THREE.Scene();
    const petalCamera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      40,
    );
    petalCamera.position.set(0, 0, 6);

    const hemiLight = new THREE.HemisphereLight("#FFFBEB", "#78350F", 1.25);
    petalScene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight("#FFF7D6", 1.85);
    dirLight.position.set(3, 5, 4);
    petalScene.add(dirLight);

    const rimLight = new THREE.DirectionalLight("#F59E0B", 0.75);
    rimLight.position.set(-4, -2, 2);
    petalScene.add(rimLight);

    const petalCount = isMobile ? 12 : 28;
    const petalGeo = createCurvedPetalGeometry();
    const petalMat = new THREE.MeshStandardMaterial({
      color: "#FFFFFF",
      roughness: 0.66,
      metalness: 0,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.82,
    });

    const instancedPetals = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    const palette = [
      new THREE.Color("#F5B718"),
      new THREE.Color("#F9C840"),
      new THREE.Color("#FDE047"),
      new THREE.Color("#EAAE16"),
    ];

    const instances: PetalInstance[] = Array.from({ length: petalCount }, (_, i) => {
      instancedPetals.setColorAt(i, palette[i % palette.length]);
      return {
        x: (Math.random() - 0.5) * 9.5,
        y: (Math.random() - 0.5) * 6.5,
        z: (Math.random() - 0.5) * 3.6 - 0.5,
        vx: (Math.random() - 0.35) * 0.004,
        vy: -(0.0045 + Math.random() * 0.0055),
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        vrx: (Math.random() - 0.5) * 0.018,
        vry: (Math.random() - 0.5) * 0.022,
        vrz: (Math.random() - 0.5) * 0.014,
        scale: 0.7 + Math.random() * 0.75,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.015 + Math.random() * 0.015,
      };
    });
    if (instancedPetals.instanceColor) {
      instancedPetals.instanceColor.needsUpdate = true;
    }
    petalScene.add(instancedPetals);

    const dummy = new THREE.Object3D();
    const pointer = { x: 0.65, y: 0.5, tx: 0.65, ty: 0.5 };
    let scrollRatio = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / Math.max(1, window.innerWidth);
      pointer.ty = 1.0 - e.clientY / Math.max(1, window.innerHeight);
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      syncAnimation();
    };

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
      petalCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      petalCamera.updateProjectionMatrix();
      if (reduceMotion) animate();
      else syncAnimation();
    };

    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = reduceMotion ? 1.5 : clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      uniforms.uTime.value = elapsed;
      uniforms.uMouse.value.set(pointer.x, pointer.y);
      uniforms.uScroll.value = scrollRatio;

      const worldMouseX = (pointer.x - 0.5) * 8.0;
      const worldMouseY = (pointer.y - 0.5) * 5.0;

      for (let i = 0; i < petalCount; i++) {
        const p = instances[i];
        if (!reduceMotion) {
          p.swayPhase += p.swaySpeed;
          p.x += p.vx + Math.sin(p.swayPhase) * 0.0045;
          p.y += p.vy;
          p.rx += p.vrx;
          p.ry += p.vry;
          p.rz += p.vrz;

          // Brisa suave do cursor nas pétalas 3D
          const dx = p.x - worldMouseX;
          const dy = p.y - worldMouseY;
          const dist = Math.hypot(dx, dy);
          if (dist < 1.6 && dist > 0.05) {
            const push = ((1.6 - dist) / 1.6) * 0.025;
            p.x += (dx / dist) * push;
            p.y += (dy / dist) * push * 0.5;
            p.ry += push * 1.4;
          }

          if (p.y < -3.6) {
            p.y = 3.6;
            p.x = (Math.random() - 0.5) * 9.5;
          }
          if (p.x > 5.0) p.x = -5.0;
          if (p.x < -5.0) p.x = 5.0;
        }

        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(p.rx, p.ry, p.rz);
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        instancedPetals.setMatrixAt(i, dummy.matrix);
      }
      instancedPetals.instanceMatrix.needsUpdate = true;

      if (!reduceMotion) {
        petalCamera.position.x = (pointer.x - 0.5) * 0.45;
        petalCamera.position.y = (pointer.y - 0.5) * 0.3 - scrollRatio * 0.5;
        petalCamera.lookAt(0, -scrollRatio * 0.3, 0);
      }

      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(petalScene, petalCamera);
    };

    let running = false;
    function syncAnimation() {
      const visible = !document.hidden && (content?.getBoundingClientRect().top ?? 1) > 0;
      if (visible === running) return;
      running = visible;
      renderer.setAnimationLoop(running ? animate : null);
    }

    window.addEventListener("resize", onResize);
    if (reduceMotion) {
      animate();
    } else {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      document.addEventListener("visibilitychange", syncAnimation);
      onScroll();
    }

    return () => {
      renderer.setAnimationLoop(null);
      document.removeEventListener("visibilitychange", syncAnimation);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      bgGeo.dispose();
      bgMat.dispose();
      petalGeo.dispose();
      petalMat.dispose();
      instancedPetals.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#E7DAC6]"
    />
  );
}
