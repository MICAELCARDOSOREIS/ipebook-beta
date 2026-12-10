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

    // Normais analíticas por diferenças finitas para brilho acetinado
    float eps = 0.008;
    float hC = heightField(uv, t, mouseUv);
    float hX = heightField(uv + vec2(eps, 0.0), t, mouseUv);
    float hY = heightField(uv + vec2(0.0, eps), t, mouseUv);

    vec3 normal = normalize(vec3((hC - hX) * 4.2, (hC - hY) * 4.2, 1.0));
    vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));

    // Luz principal quente + luz secundária dourada de ipê
    vec3 light1 = normalize(vec3(0.55, 0.65, 0.85));
    vec3 light2 = normalize(vec3(-0.65, -0.35, 0.7));

    float diff1 = max(dot(normal, light1), 0.0);
    float spec1 = pow(max(dot(normal, normalize(light1 + viewDir)), 0.0), 36.0);
    float spec2 = pow(max(dot(normal, normalize(light2 + viewDir)), 0.0), 22.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.5);

    // Paleta seda creme IpêBook (#FCFAF5, #EDE0CB, #D2BEA0) + reflexo ouro #F5B718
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
 * Fundo WebGL de seda líquida creme/pólen com reflexos dourados de ipê,
 * inspirado diretamente na estética fluida de crz.studio.
 */
export function ThreeHeroScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
    });
    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uMouse: { value: new THREE.Vector2(0.65, 0.5) },
      uScroll: { value: 0 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: LIQUID_VERTEX_SHADER,
      fragmentShader: LIQUID_FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const quad = new THREE.Mesh(geometry, material);
    scene.add(quad);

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
    };

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = reduceMotion ? 1.5 : clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      uniforms.uTime.value = elapsed;
      uniforms.uMouse.value.set(pointer.x, pointer.y);
      uniforms.uScroll.value = scrollRatio;

      renderer.render(scene, camera);
    };

    if (reduceMotion) {
      animate();
    } else {
      renderer.setAnimationLoop(animate);
    }

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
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
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
