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
  depth: number;
  drift: number;
  fallSpeed: number;
  phase: number;
  swaySpeed: number;
  tilt: number;
  roll: number;
  spin: number;
  scale: number;
};

const PETAL_BOUNDARY = 1.25;
const CAMERA_DISTANCE = 6;
const CAMERA_FOV = 45;
const HALF_CAMERA_HEIGHT = Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2));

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

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const content = container.parentElement?.querySelector("main");
    const isMobile = window.innerWidth < 768;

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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.15 : 1.5));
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
      CAMERA_FOV,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      40,
    );
    petalCamera.position.set(0, 0, CAMERA_DISTANCE);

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
    instancedPetals.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    instancedPetals.frustumCulled = false;
    const palette = [
      new THREE.Color("#F5B718"),
      new THREE.Color("#F9C840"),
      new THREE.Color("#FDE047"),
      new THREE.Color("#EAAE16"),
    ];

    const instances: PetalInstance[] = Array.from({ length: petalCount }, (_, i) => {
      instancedPetals.setColorAt(i, palette[i % palette.length]);
      return {
        x: (Math.random() - 0.5) * 2.3,
        y: (Math.random() - 0.5) * 2.4,
        depth: Math.random() * 3.1 - 1.9,
        drift: 0.025 + Math.random() * 0.07,
        fallSpeed: 0.105 + Math.random() * 0.12,
        phase: Math.random() * Math.PI * 2,
        swaySpeed: 0.8 + Math.random() * 1.15,
        tilt: (Math.random() - 0.5) * 0.7,
        roll: Math.random() * Math.PI * 2,
        spin: (Math.random() < 0.5 ? -1 : 1) * (0.22 + Math.random() * 0.6),
        scale: 0.68 + Math.random() * 0.72,
      };
    });
    if (instancedPetals.instanceColor) {
      instancedPetals.instanceColor.needsUpdate = true;
    }
    petalScene.add(instancedPetals);

    const dummy = new THREE.Object3D();
    const restingPointer = { x: 0.65, y: 0.5 };
    const pointer = { ...restingPointer, targetX: restingPointer.x, targetY: restingPointer.y, gust: 0 };
    let scrollTarget = 0;
    let scrollRatio = 0;
    let elapsed = 0;
    let lastFrameTime: number | undefined;
    let running = false;
    let needsStaticFrame = true;

    function onPointerMove(event: PointerEvent) {
      if (motionPreference.matches || event.pointerType === "touch") return;

      const x = event.clientX / Math.max(1, window.innerWidth);
      const y = 1 - event.clientY / Math.max(1, window.innerHeight);
      const distance = Math.hypot(x - pointer.targetX, y - pointer.targetY);
      pointer.gust = Math.max(pointer.gust, Math.min(1, distance * 22));
      pointer.targetX = x;
      pointer.targetY = y;
    }

    function onPointerLeave() {
      pointer.targetX = restingPointer.x;
      pointer.targetY = restingPointer.y;
      pointer.gust = 0;
    }

    function onScroll() {
      const scrollRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollTarget = THREE.MathUtils.clamp(window.scrollY / scrollRange, 0, 1);
      syncRendering();
    }

    function onResize() {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
      petalCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      petalCamera.updateProjectionMatrix();
      needsStaticFrame = true;
      onScroll();
    }

    function renderScene(time: number) {
      const still = motionPreference.matches;
      const delta = still || lastFrameTime === undefined ? 0 : Math.min((time - lastFrameTime) / 1000, 0.05);
      lastFrameTime = time;
      elapsed += delta;

      pointer.x = THREE.MathUtils.damp(pointer.x, pointer.targetX, 7, delta);
      pointer.y = THREE.MathUtils.damp(pointer.y, pointer.targetY, 7, delta);
      pointer.gust = THREE.MathUtils.damp(pointer.gust, 0, 3, delta);
      scrollRatio = THREE.MathUtils.damp(scrollRatio, scrollTarget, 6, delta);

      const aspect = petalCamera.aspect;
      const breeze = 0.018 + Math.sin(elapsed * 0.45) * 0.037;
      const pointerX = pointer.x * 2 - 1;
      const pointerY = pointer.y * 2 - 1;

      uniforms.uTime.value = still ? 1.5 : elapsed;
      uniforms.uMouse.value.set(still ? restingPointer.x : pointer.x, still ? restingPointer.y : pointer.y);
      uniforms.uScroll.value = still ? 0 : scrollRatio;

      for (let i = 0; i < petalCount; i++) {
        const petal = instances[i];
        const sway = Math.sin(petal.phase);
        if (!still) {
          const dx = petal.x - pointerX;
          const dy = petal.y - pointerY;
          const distance = Math.hypot(dx * aspect, dy);
          const influence = Math.max(0, 1 - distance / 0.42);
          const push = pointer.gust * influence * influence;

          petal.x += (breeze + petal.drift * sway + dx * push * 2.4) * delta;
          petal.y += (-petal.fallSpeed * (1 + sway * 0.16) + dy * push * 1.5) * delta;
          petal.phase += petal.swaySpeed * delta;
          petal.roll += (petal.spin + sway * 0.35) * delta;

          if (petal.y < -PETAL_BOUNDARY) {
            petal.y += PETAL_BOUNDARY * 2;
            petal.x = (Math.random() - 0.5) * 2.2;
          }
          if (petal.x > PETAL_BOUNDARY) petal.x -= PETAL_BOUNDARY * 2;
          if (petal.x < -PETAL_BOUNDARY) petal.x += PETAL_BOUNDARY * 2;
        }

        const halfHeight = (CAMERA_DISTANCE - petal.depth) * HALF_CAMERA_HEIGHT;
        dummy.position.set(petal.x * halfHeight * aspect, petal.y * halfHeight, petal.depth);
        dummy.rotation.set(petal.tilt + sway * 0.55, Math.cos(petal.phase * 0.85) * 0.85, petal.roll);
        dummy.scale.setScalar(petal.scale);
        dummy.updateMatrix();
        instancedPetals.setMatrixAt(i, dummy.matrix);
      }
      instancedPetals.instanceMatrix.needsUpdate = true;

      petalCamera.position.x = still ? 0 : pointerX * 0.12;
      petalCamera.position.y = still ? 0 : pointerY * 0.08 - scrollRatio * 0.18;
      petalCamera.lookAt(0, still ? 0 : -scrollRatio * 0.12, 0);

      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(petalScene, petalCamera);
    }

    function syncRendering() {
      const bounds = content?.getBoundingClientRect();
      // O fundo fixo só aparece na abertura e no rodapé. O miolo é opaco.
      const visible = !document.hidden && (!bounds || bounds.top > 0 || bounds.bottom < window.innerHeight);
      const still = motionPreference.matches;
      const shouldRun = visible && !still;
      if (shouldRun !== running) {
        running = shouldRun;
        lastFrameTime = undefined;
        renderer.setAnimationLoop(running ? renderScene : null);
      }
      if (visible && still && needsStaticFrame) {
        renderScene(performance.now());
        needsStaticFrame = false;
      }
    }

    function onMotionChange() {
      needsStaticFrame = true;
      syncRendering();
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", syncRendering);
    motionPreference.addEventListener("change", onMotionChange);
    onScroll();

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerLeave);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", syncRendering);
      motionPreference.removeEventListener("change", onMotionChange);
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
      className="pointer-events-none fixed inset-0 z-0 bg-[#E7DAC6]"
    />
  );
}
